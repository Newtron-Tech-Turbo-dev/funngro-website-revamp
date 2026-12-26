import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { CONTACT } from '../../data/site.js';
import { Button } from '../ui/Button.jsx';
import { Reveal } from '../ui/Reveal.jsx';

const EXPECT = [
  'Share your brand, audience and what you want to drive',
  'Get a recommended cohort, work type and starting point',
  'Agree on scope before anything goes live',
];

export function CompanyFinalCta() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="container-page">
        <Reveal y={26}>
          <div className="theme-dark relative overflow-hidden rounded-[2.25rem] bg-ink px-6 py-10 text-white shadow-[0_40px_90px_-50px_rgba(11,31,23,0.65)] sm:px-10 sm:py-12 lg:rounded-[2.75rem] lg:px-14 lg:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-leaf-600/40 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-lime-400/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="bg-dot-grid-light pointer-events-none absolute inset-0 opacity-35 [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_60%)]"
            />

            <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-14">
              <div>
                <p className="eyebrow eyebrow-dark">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-lime-300" />
                  Let’s talk
                </p>
                <h2
                  id="contact-title"
                  className="mt-4 max-w-xl text-balance font-display text-[2.2rem] font-semibold leading-[1.03] tracking-[-0.04em] text-white sm:text-[2.8rem] lg:text-[3.35rem]"
                >
                  Have a brief in mind?{' '}
                  <span className="text-lime-300">Let’s find your cohort.</span>
                </h2>
                <p className="mt-5 max-w-lg text-[1rem] leading-relaxed text-white/70 sm:text-[1.075rem]">
                  Email the Funngro team a short note about your brand and goal. We’ll help you pick
                  a format that fits — and be honest about what to expect.
                </p>

                <ul className="mt-7 space-y-3">
                  {EXPECT.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[0.94rem] leading-relaxed text-white/80"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-[1.1rem] w-[1.1rem] shrink-0 text-lime-300"
                        aria-hidden="true"
                        strokeWidth={2.3}
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[1.85rem] border border-white/12 bg-white/[0.06] p-5 backdrop-blur-sm sm:p-7">
                <p className="text-[0.68rem] font-bold uppercase tracking-[0.16em] text-lime-300">
                  Start here
                </p>
                <p className="mt-3 font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.03em] text-white">
                  Email the brand team
                </p>
                <a
                  href={CONTACT.brandEmailHref}
                  className="mt-2 inline-flex items-center gap-2 break-all rounded-lg text-[1.05rem] font-bold text-lime-300 underline decoration-lime-300/40 decoration-2 underline-offset-4 transition-colors hover:text-lime-200"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" strokeWidth={2.3} />
                  {CONTACT.brandEmail}
                </a>
                <p className="mt-3 text-[0.9rem] leading-relaxed text-white/65">
                  Prefer a ready-made email? Use the button below to open a short campaign enquiry
                  draft in your mail app.
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <Button
                    href={CONTACT.brandEnquiryHref}
                    variant="lime"
                    size="lg"
                    icon={ArrowRight}
                    className="w-full"
                  >
                    Start a campaign enquiry
                  </Button>
                  <Link
                    to="/teen"
                    className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold text-white transition-colors duration-200 hover:border-lime-300/60 hover:bg-white/10"
                  >
                    See the Teenlancer experience
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" strokeWidth={2.4} />
                  </Link>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5 text-[0.82rem] leading-relaxed text-white/55">
                  Funngro is a brand of Wishbanc Technologies Private Limited, Mumbai. Campaign
                  outcomes vary by brief and cohort and are not guaranteed.
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
