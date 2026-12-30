import {
  ArrowRight,
  Check,
  Clock,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {
  MEMBERSHIP_COPY,
  MEMBERSHIP_PLANS,
  type PlanId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface MembershipSectionProps {
  onSelectPlan: (id: PlanId) => void;
}

const TRUST_ICONS = {
  'no-online': Wallet,
  shifts: Clock,
  women: ShieldCheck,
} as const;

export function MembershipSection({ onSelectPlan }: MembershipSectionProps) {
  const { lang, t } = useLanguage();

  return (
    <section
      id="membership"
      aria-labelledby="membership-heading"
      className="border-b border-[#262629] bg-[#08080A]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
            {t(MEMBERSHIP_COPY.eyebrow)}
          </p>
          <h2
            id="membership-heading"
            className={`heading-display mt-1.5 ${
              lang === 'kn'
                ? 'text-[30px] sm:text-[36px]'
                : 'text-[40px] sm:text-[48px] lg:text-[54px]'
            }`}
          >
            <span className="text-white">
              {t(MEMBERSHIP_COPY.headlineTop)}{' '}
            </span>
            <span className="text-[#F5C518]">
              {t(MEMBERSHIP_COPY.headlineAccent)}
            </span>
          </h2>
          <p className="mt-2.5 text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[15px]">
            {t(MEMBERSHIP_COPY.subtitle)}
          </p>
        </div>

        {/* 3 Plan Cards */}
        <div className="mt-8 grid gap-5 lg:mt-10 lg:grid-cols-3 lg:items-stretch lg:gap-6">
          {MEMBERSHIP_PLANS.map((plan) => {
            const isPopular = Boolean(plan.highlighted);
            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between border bg-[#141416] p-5 sm:p-6 ${
                  isPopular
                    ? 'border-[#F5C518] shadow-[0_0_0_1px_rgba(245,197,24,0.2)]'
                    : 'border-[#262629]'
                }`}
              >
                {/* Top Accent Strip for Popular Plan */}
                {isPopular && (
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-[3px] bg-[#F5C518]"
                  />
                )}

                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h3
                      className={`font-extrabold text-white ${
                        lang === 'kn' ? 'text-[22px]' : 'text-[28px] uppercase tracking-tight'
                      }`}
                      style={
                        lang === 'kn'
                          ? undefined
                          : { fontFamily: 'var(--font-display)', fontStyle: 'italic' }
                      }
                    >
                      {t(plan.name)}
                    </h3>

                    {plan.badge && (
                      <span className="shrink-0 bg-[#F5C518] px-2.5 py-1 text-[10.5px] font-extrabold tracking-[0.08em] uppercase text-[#08080A]">
                        {t(plan.badge)}
                      </span>
                    )}
                  </div>

                  <p className="mt-1.5 text-[13px] leading-relaxed text-[#A1A1AA]">
                    {t(plan.tagline)}
                  </p>

                  {/* Price */}
                  <div className="mt-5 flex items-baseline gap-2 border-y border-[#262629] py-4">
                    <span
                      className="text-[48px] font-extrabold leading-none tabular-nums text-white sm:text-[54px]"
                      style={{ fontFamily: 'var(--font-display)' }}
                    >
                      {plan.price}
                    </span>
                    <span className="text-[13px] font-medium text-[#A1A1AA]">
                      {t(plan.period)}
                    </span>
                  </div>

                  {/* Inclusions */}
                  <ul className="mt-5 space-y-2.5">
                    {plan.features[lang].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#E4E4E7]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C518]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Bottom Desk Note + Action Button */}
                <div className="mt-6 pt-4">
                  <p className="mb-3 text-[11.5px] font-medium text-[#A1A1AA]">
                    {t(plan.deskNote)}
                  </p>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan.id)}
                    className={`flex min-h-[48px] w-full items-center justify-center gap-2 px-5 py-3 text-[13px] font-bold tracking-[0.06em] uppercase transition-colors cursor-pointer ${
                      isPopular
                        ? 'bg-[#F5C518] text-[#08080A] hover:bg-[#EAB308]'
                        : 'border border-white/30 bg-transparent text-white hover:border-[#F5C518] hover:text-[#F5C518]'
                    }`}
                  >
                    <span>{t(plan.cta)}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Billing Note */}
        <div className="mt-6 flex flex-col gap-1.5 text-[12.5px] leading-relaxed text-[#A1A1AA] sm:flex-row sm:items-center sm:justify-between">
          <p>{t(MEMBERSHIP_COPY.billingNote)}</p>
          <p className="shrink-0 text-[11.5px] text-[#71717A]">
            {t(MEMBERSHIP_COPY.demoPricingNote)}
          </p>
        </div>

        {/* Compact Horizontal Trust Strip */}
        <div className="mt-7 grid gap-3 border-t border-[#262629] pt-6 sm:grid-cols-3">
          {MEMBERSHIP_COPY.trustStrip.map((item) => {
            const Icon = TRUST_ICONS[item.id];
            return (
              <div
                key={item.id}
                className="flex items-center gap-3 border border-[#262629] bg-[#0D0D0F] px-4 py-3 text-[13px] font-medium text-[#E4E4E7]"
              >
                <Icon className="h-4.5 w-4.5 shrink-0 text-[#F5C518]" />
                <span>{t(item)}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
