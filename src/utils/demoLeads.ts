import type { Language, PlanId } from '../config/siteData';

export const DEMO_LEADS_STORAGE_KEY = 'r_fitness_demo_leads_v1';
const MAX_LEADS = 100;

export type ShiftPreference = 'morning' | 'evening' | 'flexible';
export type LeadStatus = 'pending_desk' | 'confirmed' | 'cancelled';

export interface DemoLead {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  planId: PlanId;
  planName: string;
  planPrice: string;
  shift: ShiftPreference;
  ladiesZone: boolean;
  goal: string;
  language: Language;
  status: LeadStatus;
}

const REF_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const SAMPLE_DEMO_LEADS: readonly DemoLead[] = [
  {
    id: 'RF-SMP101',
    createdAt: '2026-12-30T01:45:00.000Z',
    name: 'SAMPLE · Arjun Gowda',
    phone: '9845000101',
    planId: 'standard',
    planName: 'Standard',
    planPrice: '₹899',
    shift: 'morning',
    ladiesZone: false,
    goal: 'SAMPLE · Strength & Stamina',
    language: 'en',
    status: 'pending_desk',
  },
  {
    id: 'RF-SMP102',
    createdAt: '2026-12-29T12:15:00.000Z',
    name: 'SAMPLE · Kavya Patil',
    phone: '9900000102',
    planId: 'standard',
    planName: 'Standard',
    planPrice: '₹899',
    shift: 'evening',
    ladiesZone: true,
    goal: 'SAMPLE · Weight Loss',
    language: 'kn',
    status: 'confirmed',
  },
  {
    id: 'RF-SMP103',
    createdAt: '2026-12-28T03:00:00.000Z',
    name: 'SAMPLE · Roshan Shetty',
    phone: '9740000103',
    planId: 'pt',
    planName: 'Personal Training',
    planPrice: '₹1,499',
    shift: 'flexible',
    ladiesZone: false,
    goal: 'SAMPLE · Muscle Building',
    language: 'en',
    status: 'cancelled',
  },
];

function normalizeStatus(raw: unknown): LeadStatus {
  if (raw === 'confirmed' || raw === 'cancelled' || raw === 'pending_desk') {
    return raw;
  }
  return 'pending_desk';
}

/**
 * Generates a readable 6-character reference ID like `RF-7K3M9P`.
 */
export function generateLeadRefId(): string {
  let code = '';
  const cryptoObj =
    typeof window !== 'undefined' &&
    typeof window.crypto?.getRandomValues === 'function'
      ? window.crypto
      : null;

  if (cryptoObj) {
    const bytes = new Uint8Array(6);
    cryptoObj.getRandomValues(bytes);
    for (let i = 0; i < 6; i += 1) {
      code += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
    }
  } else {
    for (let i = 0; i < 6; i += 1) {
      code += REF_ALPHABET[Math.floor(Math.random() * REF_ALPHABET.length)];
    }
  }

  return `RF-${code}`;
}

export function readDemoLeads(): DemoLead[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(DEMO_LEADS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (
          item,
        ): item is Partial<DemoLead> & {
          id: string;
          name: string;
          phone: string;
        } =>
          typeof item === 'object' &&
          item !== null &&
          typeof (item as DemoLead).id === 'string' &&
          typeof (item as DemoLead).name === 'string' &&
          typeof (item as DemoLead).phone === 'string',
      )
      .map((item) => ({
        id: item.id,
        createdAt:
          typeof item.createdAt === 'string'
            ? item.createdAt
            : new Date().toISOString(),
        name: item.name,
        phone: item.phone,
        planId:
          item.planId === 'basic' ||
          item.planId === 'standard' ||
          item.planId === 'pt'
            ? item.planId
            : 'standard',
        planName:
          typeof item.planName === 'string' ? item.planName : 'Standard',
        planPrice:
          typeof item.planPrice === 'string' ? item.planPrice : '₹899',
        shift:
          item.shift === 'morning' ||
          item.shift === 'evening' ||
          item.shift === 'flexible'
            ? item.shift
            : 'flexible',
        ladiesZone: Boolean(item.ladiesZone),
        goal: typeof item.goal === 'string' ? item.goal : 'General Fitness',
        language: (item.language === 'kn' ? 'kn' : 'en') as Language,
        status: normalizeStatus(item.status),
      }))
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      );
  } catch {
    return [];
  }
}

export function getLeads(): DemoLead[] {
  return readDemoLeads();
}

function persistLeads(leads: DemoLead[]): DemoLead[] {
  const capped = leads.slice(0, MAX_LEADS);
  if (typeof window === 'undefined') return capped;
  try {
    window.localStorage.setItem(
      DEMO_LEADS_STORAGE_KEY,
      JSON.stringify(capped),
    );
  } catch {
    // Gracefully handle private mode or quota exhaustion without crashing UI
  }
  return capped;
}

export function saveDemoLead(lead: DemoLead): DemoLead[] {
  const existing = readDemoLeads();
  const next = [lead, ...existing.filter((item) => item.id !== lead.id)];
  return persistLeads(next);
}

export function updateLeadStatus(id: string, status: LeadStatus): DemoLead[] {
  const existing = readDemoLeads();
  const next = existing.map((item) =>
    item.id === id ? { ...item, status } : item,
  );
  return persistLeads(next);
}

export function deleteLead(id: string): DemoLead[] {
  const existing = readDemoLeads();
  const next = existing.filter((item) => item.id !== id);
  return persistLeads(next);
}

export function clearAllLeads(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(DEMO_LEADS_STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}

/**
 * Seeds 3 clearly labeled SAMPLE enquiries without duplicating them
 * if clicked multiple times.
 */
export function seedSampleLeads(): DemoLead[] {
  const existing = readDemoLeads();
  const existingIds = new Set(existing.map((item) => item.id));
  const missing = SAMPLE_DEMO_LEADS.filter(
    (sample) => !existingIds.has(sample.id),
  );
  if (missing.length === 0) return existing;
  const merged = [...missing, ...existing].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  return persistLeads(merged);
}

/**
 * Neutralizes spreadsheet formula injection (CWE-1236) and escapes RFC 4180 quotes.
 */
export function sanitizeCsvCell(value: string | number | boolean): string {
  const raw = String(value);
  const formulaSafe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  const escaped = formulaSafe.replace(/"/g, '""');
  return `"${escaped}"`;
}

export function exportLeadsCsv(leads: DemoLead[]): void {
  if (typeof window === 'undefined' || leads.length === 0) return;

  const headers = [
    'Ref ID',
    'Created (IST)',
    'Name',
    'Phone',
    'Plan',
    'Fee',
    'Shift',
    'Ladies Safe Zone',
    'Goal',
    'Language',
    'Status',
  ];

  const rows = leads.map((lead) => [
    lead.id,
    formatLeadTimestampIST(lead.createdAt),
    lead.name,
    `+91 ${lead.phone}`,
    lead.planName,
    lead.planPrice,
    lead.shift,
    lead.ladiesZone ? 'Yes' : 'No',
    lead.goal,
    lead.language.toUpperCase(),
    lead.status,
  ]);

  const csvContent = [
    headers.map(sanitizeCsvCell).join(','),
    ...rows.map((row) => row.map(sanitizeCsvCell).join(',')),
  ].join('\r\n');

  try {
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'r-fitness-demo-enquiries.csv';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch {
    // Gracefully fail in restricted download environments
  }
}

export function formatLeadTimestampIST(isoString: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}
