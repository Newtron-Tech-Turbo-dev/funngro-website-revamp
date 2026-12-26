import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MessageSquareText } from 'lucide-react';
import { COMPANY_FAQS } from '../../data/company.js';
import { CONTACT } from '../../data/site.js';
import { Accordion } from '../ui/Accordion.jsx';
import { Reveal } from '../ui/Reveal.jsx';

export function CompanyFaq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-hidden bg-mist py-16 sm:py-20 lg:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-leaf-200/50 blur-3xl"
      />
      <div className="container-page relative grid gap-9 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
        <Reveal>
          <p className="eyebrow">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf-600" />
            Brand FAQs
          </p>
          <h2
            id="faq-title"
            className="mt-4 text-balance font-display text-[2rem] font-semibold leading-[1.04] tracking-[-0.035em] text-ink sm:text-[2.5rem] lg:text-[2.9rem]"
          >
            Straight answers before you brief.
          </h2>
          <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-muted">
            The questions brand teams ask us most, answered without the jargon.
          </p>

          <div className="mt-7 rounded-[1.75rem] border border-ink/[0.07] bg-white p-6 shadow-[0_18px_50px_-38px_rgba(11,31,23,0.35)]">
            <span className="grid h-11 w-11 place-items-center rounded-2xl bg-leaf-700 text-white">
              <MessageSquareText className="h-5 w-5" aria-hidden="true" strokeWidth={2.2} />
            </span>
            <h3 className="mt-4 font-display text-[1.3rem] font-semibold leading-tight tracking-[-0.025em] text-ink">
              Have a question that isn’t here?
            </h3>
            <p className="mt-2 text-[0.93rem] leading-relaxed text-muted">
              Tell us your category, audience and goal. The Funngro team will reply with a sensible
              starting point.
            </p>
            <a
              href={CONTACT.brandEmailHref}
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-bold text-leaf-700 ring-1 ring-ink/10 transition-colors duration-200 hover:bg-leaf-50 hover:ring-leaf-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" strokeWidth={2.3} />
              {CONTACT.brandEmail}
            </a>
            <div className="mt-5 border-t border-ink/[0.07] pt-4">
              <Link
                to="/teen"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-full text-sm font-bold text-leaf-700 transition-colors hover:text-leaf-900"
              >
                Are you a teen? Explore the Teenlancer page
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
              </Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.08} y={24}>
          <Accordion items={COMPANY_FAQS} defaultOpen={0} idPrefix="company-faq" />
        </Reveal>
      </div>
    </section>
  );
}
