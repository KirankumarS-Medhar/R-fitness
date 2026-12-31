import { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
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

type HeightUnit = 'cm' | 'ftin';

const HEIGHT_MIN_CM = 100;
const HEIGHT_MAX_CM = 250;
const WEIGHT_MIN_KG = 25;
const WEIGHT_MAX_KG = 250;

function cmToFtIn(cm: number): { ft: number; inch: number } {
  const totalInches = Math.round(cm / 2.54);
  return {
    ft: Math.floor(totalInches / 12),
    inch: totalInches % 12,
  };
}

function ftInToCm(ft: number, inch: number): number {
  return Math.round((ft * 12 + inch) * 2.54);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function BmiCalculator({ onOpenProgram }: BmiCalculatorProps) {
  const { lang, t } = useLanguage();
  const [unit, setUnit] = useState<HeightUnit>('cm');
  const [cmRaw, setCmRaw] = useState('172');
  const [ftRaw, setFtRaw] = useState('5');
  const [inRaw, setInRaw] = useState('8');
  const [weightRaw, setWeightRaw] = useState('72');

  const switchUnit = (nextUnit: HeightUnit) => {
    if (nextUnit === unit) return;
    if (nextUnit === 'ftin') {
      const parsedCm = Number(cmRaw);
      if (
        Number.isFinite(parsedCm) &&
        parsedCm >= HEIGHT_MIN_CM &&
        parsedCm <= HEIGHT_MAX_CM
      ) {
        const { ft, inch } = cmToFtIn(parsedCm);
        setFtRaw(String(ft));
        setInRaw(String(inch));
      }
    } else {
      const parsedFt = Number(ftRaw);
      const parsedIn = Number(inRaw);
      if (Number.isFinite(parsedFt) && Number.isFinite(parsedIn)) {
        const converted = clamp(
          ftInToCm(parsedFt, parsedIn),
          HEIGHT_MIN_CM,
          HEIGHT_MAX_CM,
        );
        setCmRaw(String(converted));
      }
    }
    setUnit(nextUnit);
  };

  // Compute canonical height in cm
  const cmNum = Number(cmRaw);
  const ftNum = Number(ftRaw);
  const inNum = Number(inRaw);
  const weightNum = Number(weightRaw);

  const heightCm =
    unit === 'cm'
      ? cmNum
      : Number.isFinite(ftNum) &&
          Number.isFinite(inNum) &&
          ftNum >= 3 &&
          ftNum <= 8 &&
          inNum >= 0 &&
          inNum <= 11
        ? ftInToCm(ftNum, inNum)
        : Number.NaN;

  const heightValid =
    Number.isFinite(heightCm) &&
    heightCm >= HEIGHT_MIN_CM &&
    heightCm <= HEIGHT_MAX_CM;
  const weightValid =
    Number.isFinite(weightNum) &&
    weightNum >= WEIGHT_MIN_KG &&
    weightNum <= WEIGHT_MAX_KG;

  const isValid = heightValid && weightValid;
  const bmiRaw = isValid ? weightNum / Math.pow(heightCm / 100, 2) : null;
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

  const markerPct =
    bmiValue === null
      ? 50
      : Math.max(0, Math.min(100, ((bmiValue - 14) / (40 - 14)) * 100));

  // Stepper handlers
  const stepCm = (delta: number) => {
    const base = Number.isFinite(cmNum) ? cmNum : 172;
    const next = clamp(Math.round(base + delta), HEIGHT_MIN_CM, HEIGHT_MAX_CM);
    setCmRaw(String(next));
  };

  const stepFt = (delta: number) => {
    const base = Number.isFinite(ftNum) ? Math.round(ftNum) : 5;
    setFtRaw(String(clamp(base + delta, 3, 8)));
  };

  const stepIn = (delta: number) => {
    const baseIn = Number.isFinite(inNum) ? Math.round(inNum) : 8;
    const baseFt = Number.isFinite(ftNum) ? Math.round(ftNum) : 5;
    let total = baseFt * 12 + baseIn + delta;
    total = clamp(total, 39, 98); // ~100cm to ~249cm
    setFtRaw(String(Math.floor(total / 12)));
    setInRaw(String(total % 12));
  };

  const stepWeight = (delta: number) => {
    const base = Number.isFinite(weightNum) ? weightNum : 72;
    const next = clamp(
      Math.round((base + delta) * 2) / 2,
      WEIGHT_MIN_KG,
      WEIGHT_MAX_KG,
    );
    setWeightRaw(String(next));
  };

  const heightSummaryText =
    unit === 'cm' ? `${heightCm} cm` : `${ftRaw} ft ${inRaw} in (${heightCm} cm)`;

  const whatsappText =
    lang === 'kn'
      ? `ನಮಸ್ಕಾರ ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರ! ನನ್ನ BMI ${bmiValue ?? '--'} (${t(category.label)}). ಎತ್ತರ: ${heightSummaryText}, ತೂಕ: ${weightNum} kg. ${t(suggestedProgram.title)} ತರಬೇತಿ ಬಗ್ಗೆ ಮಾರ್ಗದರ್ಶನ ಬೇಕು.`
      : `Hello R FITNESS Harihar! My BMI is ${bmiValue ?? '--'} (${t(category.label)}). Height: ${heightSummaryText}, Weight: ${weightNum} kg. I would like coach guidance on ${t(suggestedProgram.title)}.`;

  return (
    <section
      id="bmi-calculator"
      aria-labelledby="bmi-heading"
      className="border-b border-[#262629] bg-[#0D0D0F]"
    >
      <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-10 lg:py-16">
        {/* Header + Segmented Unit Toggle */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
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

          {/* Sleek Segmented Toggle: cm | ft / in */}
          <div
            role="group"
            aria-label="Height unit toggle"
            className="inline-flex w-fit shrink-0 items-center border border-[#262629] bg-[#141416] p-1 text-[12px] font-bold"
          >
            <button
              type="button"
              aria-pressed={unit === 'cm'}
              onClick={() => switchUnit('cm')}
              className={`min-w-[64px] px-3.5 py-2 transition-colors cursor-pointer ${
                unit === 'cm'
                  ? 'bg-[#F5C518] text-[#08080A]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {t(BMI_COPY.unitCm)}
            </button>
            <button
              type="button"
              aria-pressed={unit === 'ftin'}
              onClick={() => switchUnit('ftin')}
              className={`min-w-[74px] px-3.5 py-2 transition-colors cursor-pointer ${
                unit === 'ftin'
                  ? 'bg-[#F5C518] text-[#08080A]'
                  : 'text-[#A1A1AA] hover:text-white'
              }`}
            >
              {t(BMI_COPY.unitFtIn)}
            </button>
          </div>
        </div>

        {/* 2-Column Split */}
        <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-12 lg:items-stretch lg:gap-8">
          {/* Left Inputs (6 cols) */}
          <div className="flex flex-col justify-center space-y-7 border border-[#262629] bg-[#141416] p-4 sm:p-7 lg:col-span-6">
            {/* Height Controls */}
            <div style={{ touchAction: 'pan-y' }}>
              <label
                htmlFor={unit === 'cm' ? 'bmi-height-cm' : 'bmi-height-ft'}
                className="mb-3 block text-[12.5px] font-bold tracking-[0.08em] uppercase text-white"
              >
                {t(BMI_COPY.heightLabel)}
              </label>

              {unit === 'cm' ? (
                <>
                  <div className="flex items-stretch gap-2">
                    <button
                      type="button"
                      aria-label="Decrease height"
                      onClick={() => stepCm(-1)}
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] transition-colors hover:border-[#F5C518] hover:bg-[#1C1C20] cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>

                    <div
                      className={`flex h-12 flex-1 items-center justify-between border bg-[#0D0D0F] px-3.5 transition-colors ${
                        heightValid
                          ? 'border-[#262629] focus-within:border-[#F5C518]'
                          : 'border-red-400'
                      }`}
                    >
                      <input
                        id="bmi-height-cm"
                        type="number"
                        inputMode="numeric"
                        min={HEIGHT_MIN_CM}
                        max={HEIGHT_MAX_CM}
                        step={1}
                        value={cmRaw}
                        onChange={(e) => setCmRaw(e.target.value)}
                        aria-invalid={!heightValid}
                        className="rf-no-spinner w-full bg-transparent text-[18px] font-extrabold tabular-nums text-white focus:outline-none"
                      />
                      <span className="ml-2 shrink-0 text-[12px] font-bold uppercase text-[#F5C518]">
                        cm
                      </span>
                    </div>

                    <button
                      type="button"
                      aria-label="Increase height"
                      onClick={() => stepCm(1)}
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] transition-colors hover:border-[#F5C518] hover:bg-[#1C1C20] cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-5 py-2" style={{ touchAction: 'pan-y' }}>
                    <input
                      type="range"
                      min={HEIGHT_MIN_CM}
                      max={HEIGHT_MAX_CM}
                      step={1}
                      value={heightValid ? heightCm : 172}
                      onChange={(e) => setCmRaw(e.target.value)}
                      aria-label={`${t(BMI_COPY.heightLabel)} slider`}
                      className="rf-slider"
                    />
                    <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#71717A]">
                      <span>{HEIGHT_MIN_CM} cm</span>
                      <span>{HEIGHT_MAX_CM} cm</span>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2 sm:gap-3">
                    {/* Feet stepper box */}
                    <div className="flex items-stretch gap-1 sm:gap-1.5">
                      <button
                        type="button"
                        aria-label="Decrease feet"
                        onClick={() => stepFt(-1)}
                        className="inline-flex h-12 w-8 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] hover:border-[#F5C518] sm:w-10 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <div
                        className={`flex h-12 min-w-0 flex-1 items-center justify-center gap-1 border bg-[#0D0D0F] px-1.5 sm:px-2.5 ${
                          heightValid
                            ? 'border-[#262629] focus-within:border-[#F5C518]'
                            : 'border-red-400'
                        }`}
                      >
                        <input
                          id="bmi-height-ft"
                          type="number"
                          inputMode="numeric"
                          min={3}
                          max={8}
                          step={1}
                          value={ftRaw}
                          onChange={(e) => setFtRaw(e.target.value)}
                          aria-label="Height feet"
                          className="rf-no-spinner w-full min-w-[3.2ch] bg-transparent text-center text-[16px] font-extrabold tabular-nums text-white focus:outline-none sm:text-[18px]"
                        />
                        <span className="shrink-0 text-[11px] font-bold text-[#F5C518] sm:text-[12px]">
                          ft
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Increase feet"
                        onClick={() => stepFt(1)}
                        className="inline-flex h-12 w-8 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] hover:border-[#F5C518] sm:w-10 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {/* Inches stepper box */}
                    <div className="flex items-stretch gap-1 sm:gap-1.5">
                      <button
                        type="button"
                        aria-label="Decrease inches"
                        onClick={() => stepIn(-1)}
                        className="inline-flex h-12 w-8 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] hover:border-[#F5C518] sm:w-10 cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <div
                        className={`flex h-12 min-w-0 flex-1 items-center justify-center gap-1 border bg-[#0D0D0F] px-1.5 sm:px-2.5 ${
                          heightValid
                            ? 'border-[#262629] focus-within:border-[#F5C518]'
                            : 'border-red-400'
                        }`}
                      >
                        <input
                          id="bmi-height-in"
                          type="number"
                          inputMode="numeric"
                          min={0}
                          max={11}
                          step={1}
                          value={inRaw}
                          onChange={(e) => setInRaw(e.target.value)}
                          aria-label="Height inches"
                          className="rf-no-spinner w-full min-w-[3.2ch] bg-transparent text-center text-[16px] font-extrabold tabular-nums text-white focus:outline-none sm:text-[18px]"
                        />
                        <span className="shrink-0 text-[11px] font-bold text-[#F5C518] sm:text-[12px]">
                          in
                        </span>
                      </div>
                      <button
                        type="button"
                        aria-label="Increase inches"
                        onClick={() => stepIn(1)}
                        className="inline-flex h-12 w-8 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] hover:border-[#F5C518] sm:w-10 cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mt-2.5 text-[11.5px] tabular-nums text-[#71717A]">
                    {heightValid
                      ? `≈ ${heightCm} cm`
                      : t(BMI_COPY.heightFtInError)}
                  </p>
                </>
              )}

              {!heightValid && (
                <p role="alert" className="mt-1.5 text-[12px] text-red-400">
                  {unit === 'cm'
                    ? t(BMI_COPY.heightError)
                    : t(BMI_COPY.heightFtInError)}
                </p>
              )}
            </div>

            {/* Weight Controls (always kg) */}
            <div style={{ touchAction: 'pan-y' }}>
              <label
                htmlFor="bmi-weight"
                className="mb-3 block text-[12.5px] font-bold tracking-[0.08em] uppercase text-white"
              >
                {t(BMI_COPY.weightLabel)}
              </label>

              <div className="flex items-stretch gap-2">
                <button
                  type="button"
                  aria-label="Decrease weight"
                  onClick={() => stepWeight(-0.5)}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] transition-colors hover:border-[#F5C518] hover:bg-[#1C1C20] cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>

                <div
                  className={`flex h-12 flex-1 items-center justify-between border bg-[#0D0D0F] px-3.5 transition-colors ${
                    weightValid
                      ? 'border-[#262629] focus-within:border-[#F5C518]'
                      : 'border-red-400'
                  }`}
                >
                  <input
                    id="bmi-weight"
                    type="number"
                    inputMode="decimal"
                    min={WEIGHT_MIN_KG}
                    max={WEIGHT_MAX_KG}
                    step={0.5}
                    value={weightRaw}
                    onChange={(e) => setWeightRaw(e.target.value)}
                    aria-invalid={!weightValid}
                    className="rf-no-spinner w-full bg-transparent text-[18px] font-extrabold tabular-nums text-white focus:outline-none"
                  />
                  <span className="ml-2 shrink-0 text-[12px] font-bold uppercase text-[#F5C518]">
                    kg
                  </span>
                </div>

                <button
                  type="button"
                  aria-label="Increase weight"
                  onClick={() => stepWeight(0.5)}
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center border border-[#262629] bg-[#0D0D0F] text-[#F5C518] transition-colors hover:border-[#F5C518] hover:bg-[#1C1C20] cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 py-1" style={{ touchAction: 'pan-y' }}>
                <input
                  type="range"
                  min={WEIGHT_MIN_KG}
                  max={WEIGHT_MAX_KG}
                  step={0.5}
                  value={weightValid ? weightNum : 72}
                  onChange={(e) => setWeightRaw(e.target.value)}
                  aria-label={`${t(BMI_COPY.weightLabel)} slider`}
                  className="rf-slider"
                />
                <div className="mt-1.5 flex justify-between text-[11px] tabular-nums text-[#71717A]">
                  <span>{WEIGHT_MIN_KG} kg</span>
                  <span>{WEIGHT_MAX_KG} kg</span>
                </div>
              </div>

              {!weightValid && (
                <p role="alert" className="mt-1.5 text-[12px] text-red-400">
                  {t(BMI_COPY.weightError)}
                </p>
              )}
            </div>
          </div>

          {/* Right Result Card (6 cols) */}
          <div className="flex flex-col justify-between border border-[#262629] bg-[#141416] p-5 sm:p-7 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#A1A1AA]">
                    {t(BMI_COPY.resultLabel)}
                  </p>
                  <p
                    className="mt-1 text-[58px] font-extrabold leading-none tabular-nums text-[#F5C518] drop-shadow-[0_0_24px_rgba(245,197,24,0.22)] sm:text-[68px]"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {bmiValue !== null ? bmiValue.toFixed(1) : '--'}
                  </p>
                </div>

                {bmiValue !== null && (
                  <div className="border border-[#F5C518] bg-[#0D0D0F] px-4 py-2 text-right">
                    <p className="text-[13px] font-extrabold tracking-[0.06em] uppercase text-[#F5C518]">
                      {t(category.label)}
                    </p>
                    <p className="text-[11.5px] tabular-nums text-[#A1A1AA]">
                      {category.range}
                    </p>
                  </div>
                )}
              </div>

              {/* Clean 4-Segment Bar + Readable Category Labels */}
              <div className="mt-6">
                <div className="relative h-3 w-full">
                  <div className="grid h-full w-full grid-cols-4 gap-1">
                    <div className="h-full bg-gradient-to-r from-[#52525B] to-[#71717A]" />
                    <div className="h-full bg-gradient-to-r from-[#EAB308]/80 to-[#F5C518]" />
                    <div className="h-full bg-gradient-to-r from-[#F5C518] to-[#D97706]" />
                    <div className="h-full bg-gradient-to-r from-[#D97706] to-[#B45309]" />
                  </div>

                  {bmiValue !== null && (
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 h-6 w-2 -translate-x-1/2 border-2 border-[#08080A] bg-white shadow-md"
                      style={{ left: `${markerPct}%` }}
                    />
                  )}
                </div>

                <div className="mt-3.5 grid grid-cols-2 gap-2 text-[11.5px] leading-snug sm:grid-cols-4">
                  {(
                    [
                      ['underweight', BMI_COPY.categories.underweight],
                      ['normal', BMI_COPY.categories.normal],
                      ['overweight', BMI_COPY.categories.overweight],
                      ['obese', BMI_COPY.categories.obese],
                    ] as const
                  ).map(([key, item]) => {
                    const active = key === categoryKey && bmiValue !== null;
                    return (
                      <div
                        key={key}
                        className={`flex flex-col items-start border px-2.5 py-2 ${
                          active
                            ? 'border-[#F5C518]/70 bg-[#F5C518]/10 text-[#F5C518]'
                            : 'border-[#262629] bg-[#0D0D0F]/70 text-[#A1A1AA]'
                        }`}
                      >
                        <span
                          className={`text-[11.5px] leading-tight ${
                            active ? 'font-bold text-[#F5C518]' : 'font-medium text-[#E4E4E7]'
                          }`}
                        >
                          {t(item.label)}
                        </span>
                        <span className="mt-0.5 text-[10.5px] tabular-nums opacity-85">
                          {item.range}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Suggested Program Card */}
              <div className="mt-6 border border-[#262629] bg-[#0D0D0F] p-4">
                <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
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
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 bg-[#F5C518] px-5 py-3 text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#08080A] transition-colors hover:bg-[#EAB308] cursor-pointer"
                >
                  <span>{t(BMI_COPY.viewProgramCta)}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>

                <a
                  href={buildWhatsAppUrl(whatsappText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center border border-white/30 bg-transparent px-5 py-3 text-[12.5px] font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518]"
                >
                  {t(BMI_COPY.whatsappCta)}
                </a>
              </div>

              <p className="text-[11.5px] leading-snug text-[#71717A]">
                {t(BMI_COPY.disclaimer)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
