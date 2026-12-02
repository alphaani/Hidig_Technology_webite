import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { PageTransition, Reveal } from '@/components/motion/MotionPrimitives';
import { CtaSection } from '@/components/sections/CtaSection';
import { Container, Section } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { faqData, type FaqItem } from '@/data/faqData';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/lib/cn';

const faqCategories: Array<'All' | FaqItem['category']> = [
  'All',
  'General',
  'Process & Delivery',
  'Security & Ownership',
  'Support',
];

export function FaqPage() {
  const [category, setCategory] = useState<'All' | FaqItem['category']>('All');
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqData[0].question);

  usePageMeta({
    title: 'Frequently Asked Questions',
    description:
      'Answers to common questions about HIDIG Technologies services, project process, security practices, and ongoing support.',
    path: '/faq',
  });

  const visibleFaqs =
    category === 'All' ? faqData : faqData.filter((item) => item.category === category);

  return (
    <PageTransition>
      <Section tone="primary" spacing="lg" gridOverlay hairlineBottom>
        <Container size="narrow">
          <Reveal>
            <Eyebrow index="FAQ" label="Questions & Answers" />
            <h1 className="mt-5 type-display-lg text-text-primary">
              Frequently Asked Questions.
            </h1>
            <p className="mt-4 text-base text-text-muted">
              Clear answers regarding how we scope engagements, architect systems, protect data,
              and support clients after launch.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-wrap gap-2">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  'rounded-[4px] border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors cursor-pointer',
                  category === cat
                    ? 'border-silver-light bg-surface text-text-primary'
                    : 'border-border-hairline bg-bg-secondary text-text-muted hover:border-border-strong',
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 divide-y divide-border-hairline border-y border-border-hairline">
            {visibleFaqs.map((faq) => {
              const isOpen = openQuestion === faq.question;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQuestion(isOpen ? null : faq.question)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <div>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-silver">
                        {faq.category}
                      </span>
                      <span className="mt-1 block text-base font-medium text-text-primary">
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-silver transition-transform duration-200',
                        isOpen && 'rotate-180 text-silver-light',
                      )}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-8 text-sm leading-relaxed text-text-muted">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      <CtaSection />
    </PageTransition>
  );
}

