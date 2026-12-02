import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { env } from '../config/env.js';
import { uploadRoot } from '../middleware/upload.js';
import { Errors } from '../utils/AppError.js';

export type MediaStorageProvider = 'cloudflare-r2' | 'cloudflare-images' | 'local';

export interface UploadedAssetResult {
  filename: string;
  url: string;
  storageProvider: MediaStorageProvider;
  storageKey: string;
}

export interface MediaStorageStatus {
  activeProvider: MediaStorageProvider;
  configuredMode: string;
  r2Configured: boolean;
  imagesConfigured: boolean;
  r2Bucket: string | null;
  r2PublicUrl: string | null;
  imagesDeliveryUrl: string | null;
}

const MIME_EXTENSIONS: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/gif': '.gif',
  'image/avif': '.avif',
  'image/svg+xml': '.svg',
  'application/pdf': '.pdf',
};

function sanitizeFolder(folder?: string): string {
  const cleaned = (folder || 'general')
    .toLowerCase()
    .replace(/[^a-z0-9/_-]+/g, '-')
    .replace(/^\/+|\/+$/g, '')
    .replace(/\/+/g, '/');
  return cleaned || 'general';
}

function hmacSha256(key: crypto.BinaryLike, data: string): Buffer {
  return crypto.createHmac('sha256', key).update(data, 'utf8').digest();
}

function sha256Hex(data: Buffer | string): string {
  return crypto.createHash('sha256').update(data).digest('hex');
}

function encodeS3Path(key: string): string {
  return key
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

function signR2Request(params: {
  method: 'PUT' | 'GET' | 'DELETE' | 'HEAD';
  accountId: string;
  accessKeyId: string;
  secretAccessKey: string;
  bucket: string;
  key?: string;
  payload: Buffer | string;
  contentType?: string;
}) {
  const host = `${params.accountId}.r2.cloudflarestorage.com`;
  const now = new Date();
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, '');
  const dateStamp = amzDate.slice(0, 8);
  const region = 'auto';
  const service = 's3';
  const canonicalUri = params.key
    ? `/${encodeURIComponent(params.bucket)}/${encodeS3Path(params.key)}`
    : `/${encodeURIComponent(params.bucket)}`;

  const payloadHash = sha256Hex(params.payload);

  const headerEntries: Array<[string, string]> = [
    ['host', host],
    ['x-amz-content-sha256', payloadHash],
    ['x-amz-date', amzDate],
  ];
  if (params.contentType) {
    headerEntries.push(['content-type', params.contentType]);
  }
  headerEntries.sort((a, b) => a[0].localeCompare(b[0]));

  const canonicalHeaders = headerEntries.map(([k, v]) => `${k}:${v}\n`).join('');
  const signedHeaders = headerEntries.map(([k]) => k).join(';');

  const canonicalRequest = [
    params.method,
    canonicalUri,
    '',
    canonicalHeaders,
    signedHeaders,
    payloadHash,
  ].join('\n');

  const credentialScope = `${dateStamp}/${region}/${service}/aws4_request`;
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    credentialScope,
    sha256Hex(canonicalRequest),
  ].join('\n');

  const kDate = hmacSha256(`AWS4${params.secretAccessKey}`, dateStamp);
  const kRegion = hmacSha256(kDate, region);
  const kService = hmacSha256(kRegion, service);
  const kSigning = hmacSha256(kService, 'aws4_request');
  const signature = crypto
    .createHmac('sha256', kSigning)
    .update(stringToSign, 'utf8')
    .digest('hex');

  const authorization = `AWS4-HMAC-SHA256 Credential=${params.accessKeyId}/${credentialScope}, SignedHeaders=${signedHeaders}, Signature=${signature}`;

  const headers: Record<string, string> = {
    Authorization: authorization,
    'x-amz-date': amzDate,
    'x-amz-content-sha256': payloadHash,
  };
  if (params.contentType) {
    headers['Content-Type'] = params.contentType;
  }

  return {
    url: `https://${host}${canonicalUri}`,
    headers,
  };
}

class MediaStorageService {
  private isR2Configured(): boolean {
    return Boolean(
      env.CLOUDFLARE_R2_ACCOUNT_ID &&
        env.CLOUDFLARE_R2_ACCESS_KEY_ID &&
        env.CLOUDFLARE_R2_SECRET_ACCESS_KEY &&
        env.CLOUDFLARE_R2_BUCKET &&
        env.CLOUDFLARE_R2_PUBLIC_URL,
    );
  }

  private isCloudflareImagesConfigured(): boolean {
    return Boolean(env.CLOUDFLARE_IMAGES_ACCOUNT_ID && env.CLOUDFLARE_IMAGES_API_TOKEN);
  }

  private resolveProvider(mimeType?: string): MediaStorageProvider {
    const mode = env.MEDIA_STORAGE_PROVIDER;

    if (mode === 'local') return 'local';

    if (mode === 'cloudflare-images') {
      if (!this.isCloudflareImagesConfigured()) {
        throw Errors.badRequest('Cloudflare Images credentials are not configured.');
      }
      if (mimeType && mimeType.startsWith('image/') && mimeType !== 'image/svg+xml') {
        return 'cloudflare-images';
      }
      return this.isR2Configured() ? 'cloudflare-r2' : 'local';
    }

    if (mode === 'cloudflare-r2') {
      if (!this.isR2Configured()) {
        throw Errors.badRequest('Cloudflare R2 credentials are not configured.');
      }
      return 'cloudflare-r2';
    }

    // auto: prefer Cloudflare Images for raster images if configured, then Cloudflare R2, else local disk
    if (
      this.isCloudflareImagesConfigured() &&
      mimeType &&
      mimeType.startsWith('image/') &&
      mimeType !== 'image/svg+xml'
    ) {
      return 'cloudflare-images';
    }
    if (this.isR2Configured()) {
      return 'cloudflare-r2';
    }
    return 'local';
  }

  getStatus(): MediaStorageStatus {
    const r2Configured = this.isR2Configured();
    const imagesConfigured = this.isCloudflareImagesConfigured();
    let activeProvider: MediaStorageProvider = 'local';

    if (env.MEDIA_STORAGE_PROVIDER === 'cloudflare-images' && imagesConfigured) {
      activeProvider = 'cloudflare-images';
    } else if (env.MEDIA_STORAGE_PROVIDER === 'cloudflare-r2' && r2Configured) {
      activeProvider = 'cloudflare-r2';
    } else if (env.MEDIA_STORAGE_PROVIDER === 'auto') {
      if (imagesConfigured) activeProvider = 'cloudflare-images';
      else if (r2Configured) activeProvider = 'cloudflare-r2';
    }

    return {
      activeProvider,
      configuredMode: env.MEDIA_STORAGE_PROVIDER,
      r2Configured,
      imagesConfigured,
      r2Bucket: env.CLOUDFLARE_R2_BUCKET || null,
      r2PublicUrl: env.CLOUDFLARE_R2_PUBLIC_URL || null,
      imagesDeliveryUrl: env.CLOUDFLARE_IMAGES_DELIVERY_URL || null,
    };
  }

  async upload(file: Express.Multer.File, folder?: string): Promise<UploadedAssetResult> {
    const ext = MIME_EXTENSIONS[file.mimetype] || path.extname(file.originalname) || '';
    const uniqueName = `${crypto.randomUUID()}${ext}`;
    const safeFolder = sanitizeFolder(folder);
    const provider = this.resolveProvider(file.mimetype);

    if (provider === 'cloudflare-images') {
      return this.uploadToCloudflareImages(file, uniqueName);
    }

    if (provider === 'cloudflare-r2') {
      return this.uploadToCloudflareR2(file, safeFolder, uniqueName);
    }

    await fs.mkdir(uploadRoot, { recursive: true });
    await fs.writeFile(path.join(uploadRoot, uniqueName), file.buffer);

    return {
      filename: uniqueName,
      url: `/uploads/${uniqueName}`,
      storageProvider: 'local',
      storageKey: uniqueName,
    };
  }

  private async uploadToCloudflareR2(
    file: Express.Multer.File,
    folder: string,
    uniqueName: string,
  ): Promise<UploadedAssetResult> {
    const key = `${folder}/${uniqueName}`;
    const signed = signR2Request({
      method: 'PUT',
      accountId: env.CLOUDFLARE_R2_ACCOUNT_ID!,
      accessKeyId: env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
      secretAccessKey: env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
      bucket: env.CLOUDFLARE_R2_BUCKET!,
      key,
      payload: file.buffer,
      contentType: file.mimetype,
    });

    const response = await fetch(signed.url, {
      method: 'PUT',
      headers: {
        ...signed.headers,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
      body: new Uint8Array(file.buffer),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      throw new Error(`Cloudflare R2 upload failed (${response.status}): ${errorText.slice(0, 200)}`);
    }

    const publicBase = env.CLOUDFLARE_R2_PUBLIC_URL!.replace(/\/+$/, '');
    const encodedKey = encodeS3Path(key);
    const directCdnUrl = `${publicBase}/${encodedKey}`;

    // Verify if the Cloudflare R2 public r2.dev / custom domain has public access enabled.
    // If disabled (404), route through the signed backend proxy so images render immediately.
    let resolvedUrl = directCdnUrl;
    try {
      const probe = await fetch(directCdnUrl, { method: 'HEAD' });
      if (!probe.ok) {
        resolvedUrl = `/api/v1/media/r2/${encodedKey}`;
      }
    } catch {
      resolvedUrl = `/api/v1/media/r2/${encodedKey}`;
    }

    return {
      filename: uniqueName,
      url: resolvedUrl,
      storageProvider: 'cloudflare-r2',
      storageKey: key,
    };
  }

  async getFromCloudflareR2(key: string): Promise<{
    buffer: Buffer;
    contentType: string;
    cacheControl: string;
  }> {
    if (!this.isR2Configured()) {
      throw Errors.notFound('Cloudflare R2 storage');
    }

    if (!/^[a-z0-9/_-]+\/[a-f0-9-]+\.[a-z0-9]+$/i.test(key) || key.includes('..')) {
      throw Errors.badRequest('Invalid media asset key');
    }

    const signed = signR2Request({
      method: 'GET',
      accountId: env.CLOUDFLARE_R2_ACCOUNT_ID!,
      accessKeyId: env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
      secretAccessKey: env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
      bucket: env.CLOUDFLARE_R2_BUCKET!,
      key,
      payload: '',
    });

    const response = await fetch(signed.url, { method: 'GET', headers: signed.headers });
    if (response.status === 404) {
      throw Errors.notFound('Media asset');
    }
    if (!response.ok) {
      throw new Error(`Cloudflare R2 fetch failed (${response.status})`);
    }

    const arrayBuffer = await response.arrayBuffer();
    return {
      buffer: Buffer.from(arrayBuffer),
      contentType: response.headers.get('content-type') || 'application/octet-stream',
      cacheControl: 'public, max-age=31536000, immutable',
    };
  }

  private async uploadToCloudflareImages(
    file: Express.Multer.File,
    uniqueName: string,
  ): Promise<UploadedAssetResult> {
    const formData = new FormData();
    const blob = new Blob([new Uint8Array(file.buffer)], { type: file.mimetype });
    formData.append('file', blob, uniqueName);

    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_IMAGES_ACCOUNT_ID}/images/v1`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.CLOUDFLARE_IMAGES_API_TOKEN}`,
      },
      body: formData,
    });

    const payload = (await response.json().catch(() => null)) as {
      success?: boolean;
      result?: { id: string; variants?: string[] };
      errors?: Array<{ message: string }>;
    } | null;

    if (!response.ok || !payload?.success || !payload.result) {
      const reason = payload?.errors?.[0]?.message || `HTTP ${response.status}`;
      throw new Error(`Cloudflare Images upload failed: ${reason}`);
    }

    const variantUrl =
      payload.result.variants?.[0] ||
      (env.CLOUDFLARE_IMAGES_DELIVERY_URL
        ? `${env.CLOUDFLARE_IMAGES_DELIVERY_URL.replace(/\/+$/, '')}/${payload.result.id}/public`
        : '');

    if (!variantUrl) {
      throw new Error('Cloudflare Images did not return a delivery variant URL.');
    }

    return {
      filename: uniqueName,
      url: variantUrl,
      storageProvider: 'cloudflare-images',
      storageKey: payload.result.id,
    };
  }

  async delete(params: {
    storageProvider?: string | null;
    storageKey?: string | null;
    filename: string;
  }): Promise<void> {
    const provider = params.storageProvider || 'local';
    const key = params.storageKey || params.filename;

    if (provider === 'cloudflare-r2' && this.isR2Configured()) {
      const signed = signR2Request({
        method: 'DELETE',
        accountId: env.CLOUDFLARE_R2_ACCOUNT_ID!,
        accessKeyId: env.CLOUDFLARE_R2_ACCESS_KEY_ID!,
        secretAccessKey: env.CLOUDFLARE_R2_SECRET_ACCESS_KEY!,
        bucket: env.CLOUDFLARE_R2_BUCKET!,
        key,
        payload: '',
      });
      await fetch(signed.url, { method: 'DELETE', headers: signed.headers }).catch(() => undefined);
      return;
    }

    if (provider === 'cloudflare-images' && this.isCloudflareImagesConfigured() && key) {
      const endpoint = `https://api.cloudflare.com/client/v4/accounts/${env.CLOUDFLARE_IMAGES_ACCOUNT_ID}/images/v1/${encodeURIComponent(key)}`;
      await fetch(endpoint, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${env.CLOUDFLARE_IMAGES_API_TOKEN}`,
        },
      }).catch(() => undefined);
      return;
    }

    const filePath = path.join(uploadRoot, params.filename);
    await fs.unlink(filePath).catch(() => undefined);
  }
}

export const mediaStorageService = new MediaStorageService();
