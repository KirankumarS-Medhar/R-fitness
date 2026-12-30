import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Database,
  Download,
  Info,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  JOIN_SLIP_COPY,
  OWNER_COPY,
} from '../config/siteData';
import { useLanguage } from '../context/LanguageContext';
import {
  clearAllLeads,
  DEMO_LEADS_STORAGE_KEY,
  deleteLead,
  exportLeadsCsv,
  formatLeadTimestampIST,
  getLeads,
  seedSampleLeads,
  updateLeadStatus,
  type DemoLead,
  type LeadStatus,
} from '../utils/demoLeads';

interface OwnerDashboardProps {
  onBackToSite: () => void;
  onGoMembership: () => void;
}

type StatusFilter = 'all' | LeadStatus;

const STATUS_STYLE: Record<LeadStatus, string> = {
  pending_desk: 'border-[#F5C518]/60 bg-[#F5C518]/10 text-[#F5C518]',
  confirmed: 'border-white/40 bg-white/10 text-white',
  cancelled: 'border-[#3F3F46] bg-[#141416] text-[#A1A1AA]',
};

export function OwnerDashboard({
  onBackToSite,
  onGoMembership,
}: OwnerDashboardProps) {
  const { lang, setLang, t } = useLanguage();
  const [leads, setLeads] = useState<DemoLead[]>(() => getLeads());
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [confirmClear, setConfirmClear] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Sync if another tab updates demo leads in localStorage
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === DEMO_LEADS_STORAGE_KEY || e.key === null) {
        setLeads(getLeads());
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const kpis = useMemo(() => {
    let pending = 0;
    let confirmed = 0;
    let ladies = 0;
    for (const lead of leads) {
      if (lead.status === 'pending_desk') pending += 1;
      if (lead.status === 'confirmed') confirmed += 1;
      if (lead.ladiesZone) ladies += 1;
    }
    return { total: leads.length, pending, confirmed, ladies };
  }, [leads]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== 'all' && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.phone.toLowerCase().includes(q) ||
        lead.id.toLowerCase().includes(q)
      );
    });
  }, [leads, searchQuery, statusFilter]);

  const getStatusLabel = (status: LeadStatus) => {
    if (status === 'confirmed') return t(OWNER_COPY.controls.confirmed);
    if (status === 'cancelled') return t(OWNER_COPY.controls.cancelled);
    return t(OWNER_COPY.controls.pending);
  };

  const getShiftText = (shift: DemoLead['shift']) =>
    t(JOIN_SLIP_COPY.shifts[shift]);

  const buildFollowUpUrl = (lead: DemoLead) => {
    const msg =
      lang === 'kn'
        ? `ನಮಸ್ಕಾರ ${lead.name}! ಆರ್ ಫಿಟ್‌ನೆಸ್ ಹರಿಹರದಿಂದ ಸಂಪರ್ಕಿಸುತ್ತಿದ್ದೇವೆ. ನಿಮ್ಮ ರೆಫರೆನ್ಸ್ ${lead.id} (${lead.planName} · ${lead.planPrice}) ನೋಂದಣಿಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಲು ಯಾವಾಗ ಭೇಟಿ ನೀಡುತ್ತೀರಿ?`
        : `Hello ${lead.name}! Reaching out from R FITNESS Harihar regarding your Paper Confirmation Slip ${lead.id} (${lead.planName} · ${lead.planPrice}). Let us know when you plan to visit the desk!`;
    return buildWhatsAppUrl(msg).replace('918123806418', `91${lead.phone}`);
  };

  const handleStatusChange = (id: string, nextStatus: LeadStatus) => {
    setLeads(updateLeadStatus(id, nextStatus));
  };

  const handleDelete = (id: string) => {
    setLeads(deleteLead(id));
    setConfirmDeleteId(null);
  };

  const handleSeed = () => {
    setLeads(seedSampleLeads());
  };

  const handleClearConfirmed = () => {
    clearAllLeads();
    setLeads([]);
    setConfirmClear(false);
    setConfirmDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-[#08080A] text-white">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#262629] bg-[#08080A]/96 backdrop-blur-sm">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-baseline gap-1 select-none">
              <span
                className="text-[24px] leading-none font-extrabold italic text-[#F5C518]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                R
              </span>
              <span
                className="text-[20px] leading-none font-extrabold italic tracking-wider text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                FITNESS
              </span>
            </span>
            <span className="text-[#3F3F46]" aria-hidden="true">
              |
            </span>
            <span className="text-[13px] font-bold tracking-[0.06em] uppercase text-[#F5C518]">
              {t(OWNER_COPY.topbarTitle)}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center border border-[#262629] bg-[#141416] p-0.5 text-[11.5px] font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('kn')}
                aria-pressed={lang === 'kn'}
                className={`px-2 py-1 cursor-pointer ${
                  lang === 'kn'
                    ? 'bg-[#F5C518] text-[#08080A]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                ಕನ್ನಡ
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`px-2 py-1 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#F5C518] text-[#08080A]'
                    : 'text-[#A1A1AA] hover:text-white'
                }`}
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={onBackToSite}
              className="inline-flex items-center gap-1.5 border border-white/25 bg-[#141416] px-3.5 py-2 text-[12px] font-semibold text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t(OWNER_COPY.backBtn)}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1400px] space-y-6 px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
        {/* Honest Demo Preview Banner */}
        <div
          role="note"
          className="flex items-start gap-3 border border-[#F5C518]/60 bg-[#141416] p-4 text-[13px] leading-relaxed text-[#E4E4E7]"
        >
          <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#F5C518]" />
          <p>{t(OWNER_COPY.bannerText)}</p>
        </div>

        {/* 4 KPI Summary Cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          <div className="border border-[#262629] bg-[#141416] p-4 sm:p-5">
            <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#A1A1AA]">
              {t(OWNER_COPY.kpis.total)}
            </p>
            <p
              className="mt-2 text-[40px] font-extrabold leading-none tabular-nums text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {kpis.total}
            </p>
          </div>

          <div className="border border-[#F5C518]/50 bg-[#141416] p-4 sm:p-5">
            <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#F5C518]">
              {t(OWNER_COPY.kpis.pending)}
            </p>
            <p
              className="mt-2 text-[40px] font-extrabold leading-none tabular-nums text-[#F5C518]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {kpis.pending}
            </p>
          </div>

          <div className="border border-[#262629] bg-[#141416] p-4 sm:p-5">
            <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#A1A1AA]">
              {t(OWNER_COPY.kpis.confirmed)}
            </p>
            <p
              className="mt-2 text-[40px] font-extrabold leading-none tabular-nums text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {kpis.confirmed}
            </p>
          </div>

          <div className="border border-[#262629] bg-[#141416] p-4 sm:p-5">
            <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#A1A1AA]">
              {t(OWNER_COPY.kpis.ladies)}
            </p>
            <p
              className="mt-2 text-[40px] font-extrabold leading-none tabular-nums text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {kpis.ladies}
            </p>
          </div>
        </div>

        {/* Controls Row */}
        <div className="space-y-3 border border-[#262629] bg-[#0D0D0F] p-4">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            {/* Search */}
            <div className="relative flex-1 lg:max-w-sm">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#71717A]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(OWNER_COPY.controls.searchPlaceholder)}
                aria-label={t(OWNER_COPY.controls.searchPlaceholder)}
                className="h-10 w-full border border-[#262629] bg-[#141416] pr-3 pl-9 text-[13px] text-white placeholder-[#71717A] focus:border-[#F5C518] focus:outline-none"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleSeed}
                className="inline-flex h-10 items-center gap-2 border border-[#F5C518]/60 bg-[#141416] px-3.5 text-[12px] font-semibold text-[#F5C518] transition-colors hover:bg-[#F5C518] hover:text-[#08080A] cursor-pointer"
              >
                <Database className="h-3.5 w-3.5" />
                <span>{t(OWNER_COPY.controls.seedSample)}</span>
              </button>

              <button
                type="button"
                disabled={filteredLeads.length === 0}
                onClick={() => exportLeadsCsv(filteredLeads)}
                className="inline-flex h-10 items-center gap-2 border border-[#262629] bg-[#141416] px-3.5 text-[12px] font-semibold text-white transition-colors hover:border-[#F5C518] hover:text-[#F5C518] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{t(OWNER_COPY.controls.exportCsv)}</span>
              </button>

              {leads.length > 0 && !confirmClear && (
                <button
                  type="button"
                  onClick={() => setConfirmClear(true)}
                  className="inline-flex h-10 items-center gap-1.5 border border-[#262629] bg-[#141416] px-3.5 text-[12px] font-semibold text-[#A1A1AA] transition-colors hover:border-red-400 hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>{t(OWNER_COPY.controls.clearAll)}</span>
                </button>
              )}

              {confirmClear && (
                <div className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleClearConfirmed}
                    className="inline-flex h-10 items-center gap-1.5 border border-red-400 bg-red-500/15 px-3 text-[12px] font-bold text-red-300 hover:bg-red-500/25 cursor-pointer"
                  >
                    <Check className="h-3.5 w-3.5" />
                    <span>{t(OWNER_COPY.controls.confirmClear)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmClear(false)}
                    className="inline-flex h-10 items-center border border-[#262629] bg-[#141416] px-3 text-[12px] text-[#A1A1AA] hover:text-white cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Status Filter Pills */}
          <div className="flex flex-wrap gap-2 border-t border-[#262629] pt-3">
            {(
              [
                { id: 'all', label: t(OWNER_COPY.controls.all) },
                { id: 'pending_desk', label: t(OWNER_COPY.controls.pending) },
                { id: 'confirmed', label: t(OWNER_COPY.controls.confirmed) },
                { id: 'cancelled', label: t(OWNER_COPY.controls.cancelled) },
              ] as const
            ).map((pill) => {
              const active = statusFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setStatusFilter(pill.id)}
                  className={`px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F5C518] text-[#08080A]'
                      : 'border border-[#262629] bg-[#141416] text-[#A1A1AA] hover:border-[#F5C518]/60 hover:text-white'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty State */}
        {leads.length === 0 ? (
          <div className="border border-dashed border-[#262629] bg-[#0D0D0F] px-6 py-14 text-center">
            <h2 className="heading-display text-[26px] text-white sm:text-[32px]">
              {t(OWNER_COPY.empty.title)}
            </h2>
            <p className="mx-auto mt-2.5 max-w-lg text-[14px] leading-relaxed text-[#A1A1AA]">
              {t(OWNER_COPY.empty.body)}
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleSeed}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 bg-[#F5C518] px-6 py-2.5 text-[12.5px] font-bold tracking-[0.06em] uppercase text-[#08080A] hover:bg-[#EAB308] cursor-pointer"
              >
                <Database className="h-4 w-4" />
                <span>{t(OWNER_COPY.controls.seedSample)}</span>
              </button>
              <button
                type="button"
                onClick={onGoMembership}
                className="inline-flex min-h-[44px] items-center justify-center border border-white/25 bg-[#141416] px-6 py-2.5 text-[12.5px] font-semibold tracking-[0.06em] uppercase text-white hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
              >
                {t(OWNER_COPY.empty.goMembership)}
              </button>
            </div>
          </div>
        ) : filteredLeads.length === 0 ? (
          <div className="border border-[#262629] bg-[#0D0D0F] p-10 text-center text-[14px] text-[#A1A1AA]">
            {t(OWNER_COPY.empty.noMatch)}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto border border-[#262629] bg-[#0D0D0F] lg:block">
              <table className="w-full min-w-[980px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[#262629] bg-[#141416] text-[11px] font-bold tracking-[0.08em] uppercase text-[#A1A1AA]">
                    <th className="px-4 py-3">{t(OWNER_COPY.table.ref)}</th>
                    <th className="px-4 py-3">{t(OWNER_COPY.table.member)}</th>
                    <th className="px-4 py-3">{t(OWNER_COPY.table.plan)}</th>
                    <th className="px-4 py-3">{t(OWNER_COPY.table.shift)}</th>
                    <th className="px-4 py-3">{t(OWNER_COPY.table.ladies)}</th>
                    <th className="px-4 py-3">{t(OWNER_COPY.table.created)}</th>
                    <th className="px-4 py-3">{t(OWNER_COPY.table.status)}</th>
                    <th className="px-4 py-3 text-right">
                      {t(OWNER_COPY.table.actions)}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#262629]">
                  {filteredLeads.map((lead) => (
                    <tr
                      key={lead.id}
                      className="transition-colors hover:bg-[#141416]/70"
                    >
                      <td className="px-4 py-3.5 font-mono text-[12px] font-bold text-[#F5C518]">
                        {lead.id}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-white">{lead.name}</p>
                        <a
                          href={`tel:+91${lead.phone}`}
                          className="mt-0.5 inline-flex items-center gap-1 text-[12px] tabular-nums text-[#A1A1AA] hover:text-[#F5C518]"
                        >
                          <Phone className="h-3 w-3" />
                          <span>+91 {lead.phone}</span>
                        </a>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-semibold text-white">
                          {lead.planName}
                        </p>
                        <p className="text-[12px] tabular-nums text-[#F5C518]">
                          {lead.planPrice}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-[#D4D4D8]">
                        {getShiftText(lead.shift)}
                      </td>
                      <td className="px-4 py-3.5">
                        {lead.ladiesZone ? (
                          <span className="inline-flex items-center gap-1 border border-[#F5C518]/50 bg-[#F5C518]/10 px-2 py-0.5 text-[11px] font-semibold text-[#F5C518]">
                            <ShieldCheck className="h-3 w-3" />
                            {t(OWNER_COPY.table.yes)}
                          </span>
                        ) : (
                          <span className="text-[12px] text-[#71717A]">
                            {t(OWNER_COPY.table.no)}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3.5 text-[12px] text-[#A1A1AA]">
                        {formatLeadTimestampIST(lead.createdAt)}
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex border px-2.5 py-1 text-[11px] font-bold uppercase ${STATUS_STYLE[lead.status]}`}
                        >
                          {getStatusLabel(lead.status)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleStatusChange(lead.id, 'confirmed')}
                            className="border border-[#262629] bg-[#141416] px-2 py-1 text-[11px] font-semibold text-white hover:border-[#F5C518] hover:text-[#F5C518] cursor-pointer"
                          >
                            {t(OWNER_COPY.table.confirmBtn)}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(lead.id, 'pending_desk')}
                            className="border border-[#262629] bg-[#141416] px-2 py-1 text-[11px] font-semibold text-[#D4D4D8] hover:border-[#F5C518] cursor-pointer"
                          >
                            {t(OWNER_COPY.table.pendingBtn)}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleStatusChange(lead.id, 'cancelled')}
                            className="border border-[#262629] bg-[#141416] px-2 py-1 text-[11px] font-semibold text-[#A1A1AA] hover:border-white/40 hover:text-white cursor-pointer"
                          >
                            {t(OWNER_COPY.table.cancelBtn)}
                          </button>

                          <a
                            href={buildFollowUpUrl(lead)}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${t(OWNER_COPY.table.whatsappBtn)} ${lead.name}`}
                            className="inline-flex items-center gap-1 border border-[#F5C518]/60 bg-[#F5C518]/10 px-2 py-1 text-[11px] font-bold text-[#F5C518] hover:bg-[#F5C518] hover:text-[#08080A]"
                          >
                            <MessageCircle className="h-3 w-3" />
                            <span>{t(OWNER_COPY.table.whatsappBtn)}</span>
                          </a>

                          {confirmDeleteId === lead.id ? (
                            <span className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleDelete(lead.id)}
                                className="border border-red-400 bg-red-500/20 px-2 py-1 text-[11px] font-bold text-red-300 cursor-pointer"
                              >
                                {t(OWNER_COPY.table.confirmDeleteBtn)}
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="border border-[#262629] bg-[#141416] px-1.5 py-1 text-[11px] text-[#A1A1AA] cursor-pointer"
                              >
                                <X className="h-3 w-3" />
                              </button>
                            </span>
                          ) : (
                            <button
                              type="button"
                              aria-label={`${t(OWNER_COPY.table.deleteBtn)} ${lead.name}`}
                              onClick={() => setConfirmDeleteId(lead.id)}
                              className="border border-[#262629] bg-[#141416] p-1 text-[#A1A1AA] hover:border-red-400 hover:text-red-400 cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="grid gap-3.5 lg:hidden">
              {filteredLeads.map((lead) => (
                <article
                  key={lead.id}
                  className="space-y-3 border border-[#262629] bg-[#141416] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="font-mono text-[12px] font-bold text-[#F5C518]">
                        {lead.id}
                      </p>
                      <h3 className="text-[16px] font-bold text-white">
                        {lead.name}
                      </h3>
                      <a
                        href={`tel:+91${lead.phone}`}
                        className="mt-0.5 inline-flex items-center gap-1 text-[12.5px] tabular-nums text-[#A1A1AA] hover:text-[#F5C518]"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        <span>+91 {lead.phone}</span>
                      </a>
                    </div>

                    <span
                      className={`border px-2 py-1 text-[10.5px] font-bold uppercase ${STATUS_STYLE[lead.status]}`}
                    >
                      {getStatusLabel(lead.status)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 border-y border-[#262629] py-2.5 text-[12px]">
                    <div>
                      <p className="text-[#71717A]">{t(OWNER_COPY.table.plan)}</p>
                      <p className="font-semibold text-white">
                        {lead.planName} ·{' '}
                        <span className="text-[#F5C518]">{lead.planPrice}</span>
                      </p>
                    </div>
                    <div>
                      <p className="text-[#71717A]">{t(OWNER_COPY.table.shift)}</p>
                      <p className="text-[#E4E4E7]">{getShiftText(lead.shift)}</p>
                    </div>
                    <div>
                      <p className="text-[#71717A]">{t(OWNER_COPY.table.created)}</p>
                      <p className="text-[#A1A1AA]">
                        {formatLeadTimestampIST(lead.createdAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#71717A]">{t(OWNER_COPY.table.ladies)}</p>
                      <p className="text-[#E4E4E7]">
                        {lead.ladiesZone
                          ? t(OWNER_COPY.table.yes)
                          : t(OWNER_COPY.table.no)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleStatusChange(lead.id, 'confirmed')}
                      className="flex-1 border border-[#262629] bg-[#0D0D0F] px-2.5 py-2 text-[11.5px] font-semibold text-white hover:border-[#F5C518] cursor-pointer"
                    >
                      {t(OWNER_COPY.table.confirmBtn)}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(lead.id, 'pending_desk')}
                      className="flex-1 border border-[#262629] bg-[#0D0D0F] px-2.5 py-2 text-[11.5px] font-semibold text-[#D4D4D8] hover:border-[#F5C518] cursor-pointer"
                    >
                      {t(OWNER_COPY.table.pendingBtn)}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleStatusChange(lead.id, 'cancelled')}
                      className="flex-1 border border-[#262629] bg-[#0D0D0F] px-2.5 py-2 text-[11.5px] font-semibold text-[#A1A1AA] hover:border-white/40 cursor-pointer"
                    >
                      {t(OWNER_COPY.table.cancelBtn)}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={buildFollowUpUrl(lead)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#F5C518] px-3 py-2 text-[12px] font-bold uppercase text-[#08080A] hover:bg-[#EAB308]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>{t(OWNER_COPY.table.whatsappBtn)}</span>
                    </a>

                    {confirmDeleteId === lead.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleDelete(lead.id)}
                          className="border border-red-400 bg-red-500/20 px-2.5 py-2 text-[11.5px] font-bold text-red-300 cursor-pointer"
                        >
                          {t(OWNER_COPY.table.confirmDeleteBtn)}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="border border-[#262629] bg-[#0D0D0F] p-2 text-[#A1A1AA] cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        aria-label={`${t(OWNER_COPY.table.deleteBtn)} ${lead.name}`}
                        onClick={() => setConfirmDeleteId(lead.id)}
                        className="border border-[#262629] bg-[#0D0D0F] p-2 text-[#A1A1AA] hover:border-red-400 hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
