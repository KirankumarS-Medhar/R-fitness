import { useState } from 'react';
import { ArrowRight, Calculator } from 'lucide-react';
import {
  BMI_COPY,
  buildWhatsAppUrl,
  PROGRAMS_DATA,
  type ProgramId,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';

interface BmiCalculatorProps {
  onOpenProgram: (id: ProgramId) => void;
}

const HEIGHT_MIN = 100;
const HEIGHT_MAX = 250;
const WEIGHT_MIN = 25;
const WEIGHT_MAX = 250;

export function BmiCalculator({ onOpenProgram }: BmiCalculatorProps) {
  const { lang, t } = useLanguage();
  const [heightRaw, setHeightRaw] = useState('172');
  const [weightRaw, setWeightRaw] = useState('72');

  const heightNum = Number(heightRaw);
  const weightNum = Number(weightRaw);

  const heightValid =
    Number.isFinite(heightNum) &&
    heightNum >= HEIGHT_MIN &&
    heightNum <= HEIGHT_MAX;
  const weightValid =
    Number.isFinite(weightNum) &&
    weightNum >= WEIGHT_MIN &&
    weightNum <= WEIGHT_MAX;

  const isValid = heightValid && weightValid;
  const bmiRaw = isValid ? weightNum / Math.pow(heightNum / 100, 2) : null;
  const bmiValue =
    bmiRaw !== null && Number.isFinite(bmiRaw)
      ? Math.round(bmiRaw * 10) / 10
      : null;

  const categoryKey: keyof typeof BMI_COPY.categories =
    bmiValue === null
      ? 'normal'
      : bmiValue < 18.5
        ? 'underweight'
        : bmiValue < 25
          ? 'normal'
          : bmiValue < 30
            ? 'overweight'
            : 'obese';

  const category = BMI_COPY.categories[categoryKey];
  const suggestedProgram =
    PROGRAMS_DATA.find((p) => p.id === category.programId) ?? PROGRAMS_DATA[0];

  // Clamp marker across 14 → 40 visual scale
  const markerPct =
    bmiValue === null
      ? 50
      : Math.max(0, Math.min(100, ((bmiValue - 14) / (40 - 14)) * 100));

  const whatsappText =
    lang === 'kn'
      ? `ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ನನ್ನ BMI ${bmiValue ?? '--'} (${t(category.label)}). ಎತ್ತರ: ${heightNum} cm, ತೂಕ: ${weightNum} kg. ${t(suggestedProgram.title)} ತರಬೇತಿ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶನ ಬೇಕು.`
      : `Hello R FITNESS Harihar! My BMI is ${bmiValue ?? '--'} (${t(category.label)}). Height: ${heightNum} cm, Weight: ${weightNum} kg. I would like coach guidance on ${t(suggestedProgram.title)}.`;

  return (
    <section
      id="bmi-calculator"
      aria-labelledby="bmi-heading"
      className="border-b border-[#262629] bg-[#0D0D0F]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Header */}
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.16em] uppercase text-[#F5C518]">
              {t(BMI_COPY.eyebrow)}
            </p>
            <h2
              id="bmi-heading"
              className={`heading-display mt-1.5 ${
                lang === 'kn'
                  ? 'text-[30px] sm:text-[36px]'
                  : 'text-[40px] sm:text-[48px] lg:text-[54px]'
              }`}
            >
              <span className="text-white">{t(BMI_COPY.headlineTop)} </span>
              <span className="text-[#F5C518]">
                {t(BMI_COPY.headlineAccent)}
              </span>
            </h2>
            <p className="mt-2.5 text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[15px]">
              {t(BMI_COPY.subtitle)}
            </p>
          </div>

          <span className="inline-flex w-fit shrink-0 items-center gap-2 border border-[#262629] bg-[#141416] px-3.5 py-2 text-[12px] font-semibold text-[#D4D4D8]">
            <Calculator className="h-3.5 w-3.5 text-[#F5C518]" />
            <span>{t(BMI_COPY.unitLabel)}</span>
          </span>
        </div>

        {/* 2-Column Layout */}
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Inputs (6 cols) */}
          <div className="flex flex-col justify-center space-y-6 border border-[#262629] bg-[#141416] p-5 sm:p-7 lg:col-span-6">
            {/* Height */}
            <div>
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="bmi-height"
                  className="text-[13px] font-bold tracking-[0.06em] uppercase text-white"
                >
                  {t(BMI_COPY.heightLabel)} (cm)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="bmi-height"
                    type="number"
                    min={HEIGHT_MIN}
                    max={HEIGHT_MAX}
                    step={1}
                    value={heightRaw}
                    onChange={(e) => setHeightRaw(e.target.value)}
                    aria-invalid={!heightValid}
                    className={`h-10 w-24 border bg-[#0D0D0F] px-2.5 text-right text-[15px] font-bold tabular-nums text-white focus:outline-none ${
                      heightValid
                        ? 'border-[#262629] focus:border-[#F5C518]'
                        : 'border-red-400 focus:border-red-400'
                    }`}
                  />
                  <span className="text-[12px] text-[#A1A1AA]">cm</span>
                </div>
              </div>

              <input
                type="range"
                min={HEIGHT_MIN}
                max={HEIGHT_MAX}
                step={1}
                value={heightValid ? heightNum : 172}
                onChange={(e) => setHeightRaw(e.target.value)}
                aria-label={`${t(BMI_COPY.heightLabel)} slider`}
                className="rf-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#71717A]">
                <span>{HEIGHT_MIN} cm</span>
                <span>{HEIGHT_MAX} cm</span>
              </div>
              {!heightValid && (
                <p role="alert" className="mt-1.5 text-[12px] text-red-400">
                  {t(BMI_COPY.heightError)}
                </p>
              )}
            </div>

            {/* Weight */}
            <div>
              <div className="mb-2.5 flex items-center justify-between gap-3">
                <label
                  htmlFor="bmi-weight"
                  className="text-[13px] font-bold tracking-[0.06em] uppercase text-white"
                >
                  {t(BMI_COPY.weightLabel)} (kg)
                </label>
                <div className="flex items-center gap-1.5">
                  <input
                    id="bmi-weight"
                    type="number"
                    min={WEIGHT_MIN}
                    max={WEIGHT_MAX}
                    step={0.5}
                    value={weightRaw}
                    onChange={(e) => setWeightRaw(e.target.value)}
                    aria-invalid={!weightValid}
                    className={`h-10 w-24 border bg-[#0D0D0F] px-2.5 text-right text-[15px] font-bold tabular-nums text-white focus:outline-none ${
                      weightValid
                        ? 'border-[#262629] focus:border-[#F5C518]'
                        : 'border-red-400 focus:border-red-400'
                    }`}
                  />
                  <span className="text-[12px] text-[#A1A1AA]">kg</span>
                </div>
              </div>

              <input
                type="range"
                min={WEIGHT_MIN}
                max={WEIGHT_MAX}
                step={0.5}
                value={weightValid ? weightNum : 72}
                onChange={(e) => setWeightRaw(e.target.value)}
                aria-label={`${t(BMI_COPY.weightLabel)} slider`}
                className="rf-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#71717A]">
                <span>{WEIGHT_MIN} kg</span>
                <span>{WEIGHT_MAX} kg</span>
              </div>
              {!weightValid && (
                <p role="alert" className="mt-1.5 text-[12px] text-red-400">
                  {t(BMI_COPY.weightError)}
                </p>
              )}
            </div>
          </div>

          {/* Right Result Panel (6 cols) */}
          <div className="flex flex-col justify-between border border-[#262629] bg-[#141416] p-5 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#A1A1AA]">
                    {t(BMI_COPY.resultLabel)}
                  </p>
                  <p
                    className="mt-1 text-[56px] font-extrabold leading-none tabular-nums text-white sm:text-[64px]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {bmiValue !== null ? bmiValue.toFixed(1) : '--'}
                  </p>
                </div>

                {bmiValue !== null && (
                  <div className="border border-[#F5C518] bg-[#0D0D0F] px-3.5 py-2 text-right">
                    <p className="text-[13px] font-extrabold tracking-[0.08em] uppercase text-[#F5C518]">
                      {t(category.label)}
                    </p>
                    <p className="text-[11px] tabular-nums text-[#A1A1AA]">
                      {category.range}
                    </p>
                  </div>
                )}
              </div>

              {/* 4-Segment Visual Scale Bar */}
              <div className="mt-6">
                <div className="relative h-3 w-full">
                  <div className="grid h-full w-full grid-cols-4 gap-1">
                    <div
                      className={`h-full ${
                        categoryKey === 'underweight' && bmiValue !== null
                          ? 'bg-[#71717A]'
                          : 'bg-[#262629]'
                      }`}
                    />
                    <div
                      className={`h-full ${
                        categoryKey === 'normal' && bmiValue !== null
                          ? 'bg-[#F5C518]'
                          : 'bg-[#3F3F46]/65'
                      }`}
                    />
                    <div
                      className={`h-full ${
                        categoryKey === 'overweight' && bmiValue !== null
                          ? 'bg-[#EAB308]'
                          : 'bg-[#262629]'
                      }`}
                    />
                    <div
                      className={`h-full ${
                        categoryKey === 'obese' && bmiValue !== null
                          ? 'bg-[#D97706]'
                          : 'bg-[#262629]'
                      }`}
                    />
                  </div>

                  {bmiValue !== null && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 h-6 w-1.5 -translate-x-1/2 border border-[#08080A] bg-white shadow"
                      style={{ left: `${markerPct}%` }}
                    />
                  )}
                </div>

                <div className="mt-2.5 grid grid-cols-4 gap-1 text-[10px] leading-tight text-[#A1A1AA] sm:text-[11px]">
                  <span>{t(BMI_COPY.categories.underweight.label)}</span>
                  <span className="text-center">
                    {t(BMI_COPY.categories.normal.label)}
                  </span>
                  <span className="text-center">
                    {t(BMI_COPY.categories.overweight.label)}
                  </span>
                  <span className="text-right">
                    {t(BMI_COPY.categories.obese.label)}
                  </span>
                </div>
              </div>

              {/* Suggested Program */}
              <div className="mt-6 border border-[#262629] bg-[#0D0D0F] p-4">
                <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#F5C518]">
                  {t(BMI_COPY.suggestedLabel)}: {t(suggestedProgram.title)}
                </p>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#D4D4D8]">
                  {t(category.tip)}
                </p>
              </div>
            </div>

            {/* CTAs + Neutral Non-Medical Disclaimer */}
            <div className="mt-6 space-y-3">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onOpenProgram(suggestedProgram.id)}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 bg-[#F5C518] px-5 py-3 text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308] cursor-pointer"
                >
                  <span>{t(BMI_COPY.viewProgramCta)}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>

                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center border border-white/30 bg-transparent px-5 py-3 text-[12.5px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
                >
                  {t(BMI_COPY.whatsappCta)}
                </a>
              </div>

              <p className="text-[11.5px] text-[#71717A]">
                {t(BMI_COPY.disclaimer)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
