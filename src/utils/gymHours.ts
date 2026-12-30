export interface GymStatus {
  isOpen: boolean;
  statusEn: string;
  statusKn: string;
  detailEn: string;
  detailKn: string;
}

const WEEKDAY_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const MORNING_OPEN = 5 * 60; // 05:00
const MORNING_CLOSE = 12 * 60; // 12:00
const EVENING_OPEN = 17 * 60; // 17:00
const EVENING_CLOSE = 22 * 60; // 22:00

/**
 * Computes real-time Open/Closed status in IST (Asia/Kolkata).
 * Verified timings: Mon–Sat 05:00–12:00 & 17:00–22:00, Sun Closed.
 */
export function getGymStatusIST(now: Date = new Date()): GymStatus {
  const formatter = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  });

  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === 'weekday')?.value ?? 'Mon';
  const hourStr = parts.find((p) => p.type === 'hour')?.value ?? '0';
  const minuteStr = parts.find((p) => p.type === 'minute')?.value ?? '0';

  const day = WEEKDAY_MAP[weekdayStr] ?? 1;
  const hour = Number.parseInt(hourStr, 10) % 24;
  const minute = Number.parseInt(minuteStr, 10);
  const totalMinutes = hour * 60 + minute;

  // Sunday — closed all day
  if (day === 0) {
    return {
      isOpen: false,
      statusEn: 'CLOSED',
      statusKn: 'ಮುಚ್ಚಿದೆ',
      detailEn: 'Opens Mon 5:00 AM',
      detailKn: 'ಸೋಮ ಬೆ. 5:00ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ',
    };
  }

  // Morning shift: 05:00 – 12:00
  if (totalMinutes >= MORNING_OPEN && totalMinutes < MORNING_CLOSE) {
    return {
      isOpen: true,
      statusEn: 'OPEN NOW',
      statusKn: 'ಈಗ ತೆರೆದಿದೆ',
      detailEn: 'Closes 12:00 PM',
      detailKn: 'ಮ. 12:00ಕ್ಕೆ ಮುಚ್ಚುತ್ತದೆ',
    };
  }

  // Afternoon break: 12:00 – 17:00
  if (totalMinutes >= MORNING_CLOSE && totalMinutes < EVENING_OPEN) {
    return {
      isOpen: false,
      statusEn: 'CLOSED',
      statusKn: 'ಮುಚ್ಚಿದೆ',
      detailEn: 'Opens 5:00 PM',
      detailKn: 'ಸಂ. 5:00ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ',
    };
  }

  // Evening shift: 17:00 – 22:00
  if (totalMinutes >= EVENING_OPEN && totalMinutes < EVENING_CLOSE) {
    return {
      isOpen: true,
      statusEn: 'OPEN NOW',
      statusKn: 'ಈಗ ತೆರೆದಿದೆ',
      detailEn: 'Closes 10 PM',
      detailKn: 'ರಾ. 10:00ಕ್ಕೆ ಮುಚ್ಚುತ್ತದೆ',
    };
  }

  // Before 05:00 AM (Mon–Sat)
  if (totalMinutes < MORNING_OPEN) {
    return {
      isOpen: false,
      statusEn: 'CLOSED',
      statusKn: 'ಮುಚ್ಚಿದೆ',
      detailEn: 'Opens 5:00 AM',
      detailKn: 'ಬೆ. 5:00ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ',
    };
  }

  // After 22:00 PM
  if (day === 6) {
    return {
      isOpen: false,
      statusEn: 'CLOSED',
      statusKn: 'ಮುಚ್ಚಿದೆ',
      detailEn: 'Opens Mon 5:00 AM',
      detailKn: 'ಸೋಮ ಬೆ. 5:00ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ',
    };
  }

  return {
    isOpen: false,
    statusEn: 'CLOSED',
    statusKn: 'ಮುಚ್ಚಿದೆ',
    detailEn: 'Opens 5:00 AM',
    detailKn: 'ಬೆ. 5:00ಕ್ಕೆ ತೆರೆಯುತ್ತದೆ',
  };
}
