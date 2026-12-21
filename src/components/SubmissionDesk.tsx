import {useEffect, useId, useState, type FormEvent} from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  Mail,
  Trash2,
} from 'lucide-react';
import {
  HOUSE_EMAIL,
  SENDER_ROLE_OPTIONS,
  TRACK_OPTIONS,
  type TrackId,
} from '../data/houseData';
import {
  createMessageRecord,
  createPortfolioRecord,
  formatShortDate,
  validateMessageForm,
  validatePortfolioForm,
  type MessageFormInput,
  type PortfolioFormInput,
  type SubmissionKind,
  type SubmissionRecord,
  type ValidationErrors,
} from '../utils/submissions';

interface SubmissionDeskProps {
  activeTab: SubmissionKind;
  onTabChange: (tab: SubmissionKind) => void;
  selectedTrack: TrackId;
  onTrackChange: (track: TrackId) => void;
  savedSubmissions: SubmissionRecord[];
  onSaveSubmission: (record: SubmissionRecord) => void;
  onRemoveSubmission: (id: string) => void;
  focusRequestId: number;
}

const INPUT_BASE =
  'w-full bg-[#0e0e11] border border-[rgba(242,240,234,0.16)] px-4 py-3 text-[0.9rem] text-[#f2f0ea] placeholder:text-[#7c7870] transition-colors duration-200 focus:border-[#c9b896] focus:outline-none';

const LABEL_BASE = 'block text-[0.8125rem] text-[#b8b4aa] mb-2';

function createInitialPortfolio(track: TrackId): PortfolioFormInput {
  return {
    track,
    name: '',
    email: '',
    projectTitle: '',
    portfolioUrl: '',
    note: '',
    availability: '',
    representation: '',
  };
}

function createInitialMessage(): MessageFormInput {
  return {
    senderRole: SENDER_ROLE_OPTIONS[0],
    name: '',
    agency: '',
    email: '',
    subject: '',
    message: '',
  };
}

export function SubmissionDesk({
  activeTab,
  onTabChange,
  selectedTrack,
  onTrackChange,
  savedSubmissions,
  onSaveSubmission,
  onRemoveSubmission,
  focusRequestId,
}: SubmissionDeskProps) {
  const idPrefix = useId();
  const [portfolio, setPortfolio] = useState<PortfolioFormInput>(() =>
    createInitialPortfolio(selectedTrack),
  );
  const [portfolioErrors, setPortfolioErrors] = useState<
    ValidationErrors<keyof PortfolioFormInput>
  >({});

  const [messageForm, setMessageForm] = useState<MessageFormInput>(createInitialMessage);
  const [messageErrors, setMessageErrors] = useState<
    ValidationErrors<keyof MessageFormInput>
  >({});

  const [latestReceipt, setLatestReceipt] = useState<SubmissionRecord | null>(null);
  const [copiedReceipt, setCopiedReceipt] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);

  // Sync track when user selects an open call brief.
  useEffect(() => {
    setPortfolio((prev) => ({...prev, track: selectedTrack}));
  }, [selectedTrack]);

  // Clear confirmation receipt when navigating explicitly via CTA to start fresh.
  useEffect(() => {
    if (focusRequestId > 0) {
      setLatestReceipt(null);
    }
  }, [focusRequestId]);

  const handleCopyText = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    setCopiedReceipt(true);
    window.setTimeout(() => setCopiedReceipt(false), 2400);
  };

  const handlePortfolioSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validatePortfolioForm(portfolio);
    setPortfolioErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const record = createPortfolioRecord(portfolio);
    onSaveSubmission(record);
    setLatestReceipt(record);
    setPortfolio(createInitialPortfolio(portfolio.track));
    setPortfolioErrors({});
  };

  const handleMessageSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const errors = validateMessageForm(messageForm);
    setMessageErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    const record = createMessageRecord(messageForm);
    onSaveSubmission(record);
    setLatestReceipt(record);
    setMessageForm(createInitialMessage());
    setMessageErrors({});
  };

  const handleTabSelect = (tab: SubmissionKind) => {
    onTabChange(tab);
    setLatestReceipt(null);
  };

  const errorClass = (hasError: boolean) =>
    hasError ? 'border-[#d98a7c]' : '';

  return (
    <section
      id="submissions"
      className="scroll-mt-16 border-b border-[rgba(242,240,234,0.1)] bg-[#09090b]"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left guidance column */}
          <div className="lg:col-span-4 space-y-6">
            <p className="text-[0.8125rem] tracking-[0.04em] text-[#918d84]">
              04 · Submissions Desk
            </p>
            <h2 className="font-display font-light text-[clamp(2rem,3.3vw,3rem)] leading-[1.08] tracking-[-0.01em] text-[#f2f0ea] text-balance">
              Share your work or write directly.
            </h2>
            <p className="text-[0.925rem] leading-[1.72] text-[#b8b4aa]">
              Submit a director pitch deck, cinematography reel, editing sample, or
              crew portfolio—or send a direct note as an artist, manager, or agent.
            </p>

            <div className="pt-6 border-t border-[rgba(242,240,234,0.1)] space-y-3 text-[0.84rem] text-[#918d84]">
              <p>
                Every entry generates a formatted reference brief ready to send
                directly to{' '}
                <a
                  href={`mailto:${HOUSE_EMAIL}`}
                  className="text-[#c9b896] hover:text-[#dfd2b6] border-b border-[#c9b896]/35 transition-colors break-all"
                >
                  {HOUSE_EMAIL}
                </a>
                .
              </p>
              <p>
                Please use private viewing links (Vimeo, Frame.io, Drive, or PDF
                links) rather than raw file attachments.
              </p>
            </div>
          </div>

          {/* Right interactive desk */}
          <div className="lg:col-span-8">
            {/* Accessible segmented tabs */}
            <div
              role="tablist"
              aria-label="Submission type"
              className="flex items-center gap-8 border-b border-[rgba(242,240,234,0.12)] mb-10 overflow-x-auto"
            >
              <button
                type="button"
                role="tab"
                id={`${idPrefix}-tab-portfolio`}
                aria-selected={activeTab === 'portfolio'}
                aria-controls={`${idPrefix}-panel-portfolio`}
                onClick={() => handleTabSelect('portfolio')}
                className={`pb-4 text-[0.9rem] whitespace-nowrap shrink-0 border-b-2 transition-colors duration-200 cursor-pointer ${
                  activeTab === 'portfolio'
                    ? 'border-[#c9b896] text-[#f2f0ea]'
                    : 'border-transparent text-[#918d84] hover:text-[#f2f0ea]'
                }`}
              >
                Submit Portfolio &amp; Pitch Deck
              </button>

              <button
                type="button"
                role="tab"
                id={`${idPrefix}-tab-message`}
                aria-selected={activeTab === 'message'}
                aria-controls={`${idPrefix}-panel-message`}
                onClick={() => handleTabSelect('message')}
                className={`pb-4 text-[0.9rem] whitespace-nowrap shrink-0 border-b-2 transition-colors duration-200 cursor-pointer ${
                  activeTab === 'message'
                    ? 'border-[#c9b896] text-[#f2f0ea]'
                    : 'border-transparent text-[#918d84] hover:text-[#f2f0ea]'
                }`}
              >
                Direct Message
              </button>
            </div>

            {latestReceipt ? (
              <div
                role="status"
                aria-live="polite"
                className="border border-[rgba(242,240,234,0.16)] bg-[#101012] p-6 sm:p-10 animate-quiet-in"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-[rgba(242,240,234,0.1)]">
                  <div>
                    <p className="text-[0.8125rem] text-[#c9b896]">
                      Brief Prepared &amp; Saved Locally
                    </p>
                    <h3 className="mt-1 font-display text-[2rem] font-light text-[#f2f0ea]">
                      {latestReceipt.title}
                    </h3>
                  </div>
                  <span className="font-mono text-[0.85rem] tabular-nums text-[#c9b896]">
                    {latestReceipt.reference}
                  </span>
                </div>

                <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-[0.875rem]">
                  <div>
                    <dt className="text-[#918d84] mb-1">From</dt>
                    <dd className="text-[#f2f0ea]">
                      {latestReceipt.name} · {latestReceipt.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#918d84] mb-1">
                      {latestReceipt.kind === 'portfolio' ? 'Track' : 'Sender Role'}
                    </dt>
                    <dd className="text-[#f2f0ea]">{latestReceipt.metaLine}</dd>
                  </div>
                  {latestReceipt.url && (
                    <div className="sm:col-span-2">
                      <dt className="text-[#918d84] mb-1">Submitted Link</dt>
                      <dd className="text-[#c9b896] break-all">{latestReceipt.url}</dd>
                    </div>
                  )}
                  <div className="sm:col-span-2">
                    <dt className="text-[#918d84] mb-1">
                      {latestReceipt.kind === 'portfolio' ? 'Note / Logline' : 'Message'}
                    </dt>
                    <dd className="text-[#b8b4aa] leading-[1.68] whitespace-pre-line">
                      {latestReceipt.body}
                    </dd>
                  </div>
                </dl>

                <p className="mt-6 pt-5 border-t border-[rgba(242,240,234,0.08)] text-[0.8125rem] leading-[1.6] text-[#918d84]">
                  This draft is saved in your browser receipt list below. To deliver it
                  directly to our producers, open it in your mail client or copy the
                  formatted brief and send it to {HOUSE_EMAIL}.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={latestReceipt.mailtoHref}
                    className="inline-flex items-center gap-2 bg-[#f2f0ea] px-6 py-3 text-[0.875rem] font-medium text-[#09090b] hover:bg-[#dfd2b6] transition-colors whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                    Send via Email Client
                  </a>

                  <button
                    type="button"
                    onClick={() => handleCopyText(latestReceipt.formattedText)}
                    className="inline-flex items-center gap-2 border border-[rgba(242,240,234,0.18)] px-5 py-3 text-[0.875rem] text-[#f2f0ea] hover:border-[#c9b896] hover:text-[#c9b896] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedReceipt ? (
                      <>
                        <Check className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                        Copied Brief
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                        Copy Formatted Brief
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setLatestReceipt(null)}
                    className="px-3 py-3 text-[0.875rem] text-[#b8b4aa] hover:text-[#f2f0ea] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : activeTab === 'portfolio' ? (
              <div
                role="tabpanel"
                id={`${idPrefix}-panel-portfolio`}
                aria-labelledby={`${idPrefix}-tab-portfolio`}
              >
                <form
                  onSubmit={handlePortfolioSubmit}
                  noValidate
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`${idPrefix}-track`} className={LABEL_BASE}>
                        Submission Track
                      </label>
                      <select
                        id={`${idPrefix}-track`}
                        value={portfolio.track}
                        onChange={(e) => {
                          const next = e.target.value as TrackId;
                          setPortfolio((prev) => ({...prev, track: next}));
                          onTrackChange(next);
                        }}
                        className={`${INPUT_BASE} cursor-pointer`}
                      >
                        {TRACK_OPTIONS.map((option) => (
                          <option
                            key={option.value}
                            value={option.value}
                            className="bg-[#101012] text-[#f2f0ea]"
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor={`${idPrefix}-name`} className={LABEL_BASE}>
                        Full Name *
                      </label>
                      <input
                        id={`${idPrefix}-name`}
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Maya Patel"
                        value={portfolio.name}
                        onChange={(e) => {
                          setPortfolio((prev) => ({...prev, name: e.target.value}));
                          setPortfolioErrors((prev) => ({...prev, name: undefined}));
                        }}
                        aria-invalid={Boolean(portfolioErrors.name)}
                        aria-describedby={
                          portfolioErrors.name ? `${idPrefix}-name-err` : undefined
                        }
                        className={`${INPUT_BASE} ${errorClass(Boolean(portfolioErrors.name))}`}
                      />
                      {portfolioErrors.name && (
                        <p
                          id={`${idPrefix}-name-err`}
                          role="alert"
                          className="mt-2 text-[0.8rem] text-[#e5a296]"
                        >
                          {portfolioErrors.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`${idPrefix}-email`} className={LABEL_BASE}>
                        Email Address *
                      </label>
                      <input
                        id={`${idPrefix}-email`}
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={portfolio.email}
                        onChange={(e) => {
                          setPortfolio((prev) => ({...prev, email: e.target.value}));
                          setPortfolioErrors((prev) => ({...prev, email: undefined}));
                        }}
                        aria-invalid={Boolean(portfolioErrors.email)}
                        aria-describedby={
                          portfolioErrors.email ? `${idPrefix}-email-err` : undefined
                        }
                        className={`${INPUT_BASE} ${errorClass(Boolean(portfolioErrors.email))}`}
                      />
                      {portfolioErrors.email && (
                        <p
                          id={`${idPrefix}-email-err`}
                          role="alert"
                          className="mt-2 text-[0.8rem] text-[#e5a296]"
                        >
                          {portfolioErrors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor={`${idPrefix}-project`} className={LABEL_BASE}>
                        Project or Reel Title *
                      </label>
                      <input
                        id={`${idPrefix}-project`}
                        type="text"
                        placeholder="e.g. Salt & Glass — Pitch Deck"
                        value={portfolio.projectTitle}
                        onChange={(e) => {
                          setPortfolio((prev) => ({
                            ...prev,
                            projectTitle: e.target.value,
                          }));
                          setPortfolioErrors((prev) => ({
                            ...prev,
                            projectTitle: undefined,
                          }));
                        }}
                        aria-invalid={Boolean(portfolioErrors.projectTitle)}
                        aria-describedby={
                          portfolioErrors.projectTitle
                            ? `${idPrefix}-project-err`
                            : undefined
                        }
                        className={`${INPUT_BASE} ${errorClass(Boolean(portfolioErrors.projectTitle))}`}
                      />
                      {portfolioErrors.projectTitle && (
                        <p
                          id={`${idPrefix}-project-err`}
                          role="alert"
                          className="mt-2 text-[0.8rem] text-[#e5a296]"
                        >
                          {portfolioErrors.projectTitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-url`} className={LABEL_BASE}>
                      Portfolio, Reel, or Pitch Deck Link *
                    </label>
                    <input
                      id={`${idPrefix}-url`}
                      type="url"
                      placeholder="https://vimeo.com/... or private drive link"
                      value={portfolio.portfolioUrl}
                      onChange={(e) => {
                        setPortfolio((prev) => ({
                          ...prev,
                          portfolioUrl: e.target.value,
                        }));
                        setPortfolioErrors((prev) => ({
                          ...prev,
                          portfolioUrl: undefined,
                        }));
                      }}
                      aria-invalid={Boolean(portfolioErrors.portfolioUrl)}
                      aria-describedby={
                        portfolioErrors.portfolioUrl ? `${idPrefix}-url-err` : undefined
                      }
                      className={`${INPUT_BASE} ${errorClass(Boolean(portfolioErrors.portfolioUrl))}`}
                    />
                    {portfolioErrors.portfolioUrl && (
                      <p
                        id={`${idPrefix}-url-err`}
                        role="alert"
                        className="mt-2 text-[0.8rem] text-[#e5a296]"
                      >
                        {portfolioErrors.portfolioUrl}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-note`} className={LABEL_BASE}>
                      Logline or Artistic Note *
                    </label>
                    <textarea
                      id={`${idPrefix}-note`}
                      rows={4}
                      placeholder="Share your vision, format, tone, or the kind of collaboration you are seeking."
                      value={portfolio.note}
                      onChange={(e) => {
                        setPortfolio((prev) => ({...prev, note: e.target.value}));
                        setPortfolioErrors((prev) => ({...prev, note: undefined}));
                      }}
                      aria-invalid={Boolean(portfolioErrors.note)}
                      aria-describedby={
                        portfolioErrors.note ? `${idPrefix}-note-err` : undefined
                      }
                      className={`${INPUT_BASE} resize-y ${errorClass(Boolean(portfolioErrors.note))}`}
                    />
                    {portfolioErrors.note && (
                      <p
                        id={`${idPrefix}-note-err`}
                        role="alert"
                        className="mt-2 text-[0.8rem] text-[#e5a296]"
                      >
                        {portfolioErrors.note}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`${idPrefix}-avail`} className={LABEL_BASE}>
                        Availability / Location (optional)
                      </label>
                      <input
                        id={`${idPrefix}-avail`}
                        type="text"
                        placeholder="e.g. London · Spring 2027"
                        value={portfolio.availability}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            availability: e.target.value,
                          }))
                        }
                        className={INPUT_BASE}
                      />
                    </div>

                    <div>
                      <label htmlFor={`${idPrefix}-rep`} className={LABEL_BASE}>
                        Representation (optional)
                      </label>
                      <input
                        id={`${idPrefix}-rep`}
                        type="text"
                        placeholder="Agency or manager name"
                        value={portfolio.representation}
                        onChange={(e) =>
                          setPortfolio((prev) => ({
                            ...prev,
                            representation: e.target.value,
                          }))
                        }
                        className={INPUT_BASE}
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-[#f2f0ea] px-7 py-3.5 text-[0.875rem] font-medium text-[#09090b] hover:bg-[#dfd2b6] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Prepare Submission
                    </button>
                    <p className="text-[0.8125rem] text-[#918d84]">
                      Includes instant reference number &amp; email dispatch link.
                    </p>
                  </div>
                </form>
              </div>
            ) : (
              <div
                role="tabpanel"
                id={`${idPrefix}-panel-message`}
                aria-labelledby={`${idPrefix}-tab-message`}
              >
                <form onSubmit={handleMessageSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`${idPrefix}-sender-role`} className={LABEL_BASE}>
                        Writing As
                      </label>
                      <select
                        id={`${idPrefix}-sender-role`}
                        value={messageForm.senderRole}
                        onChange={(e) =>
                          setMessageForm((prev) => ({
                            ...prev,
                            senderRole: e.target.value,
                          }))
                        }
                        className={`${INPUT_BASE} cursor-pointer`}
                      >
                        {SENDER_ROLE_OPTIONS.map((role) => (
                          <option
                            key={role}
                            value={role}
                            className="bg-[#101012] text-[#f2f0ea]"
                          >
                            {role}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor={`${idPrefix}-msg-name`} className={LABEL_BASE}>
                        Your Name *
                      </label>
                      <input
                        id={`${idPrefix}-msg-name`}
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Julian Brooks"
                        value={messageForm.name}
                        onChange={(e) => {
                          setMessageForm((prev) => ({...prev, name: e.target.value}));
                          setMessageErrors((prev) => ({...prev, name: undefined}));
                        }}
                        aria-invalid={Boolean(messageErrors.name)}
                        aria-describedby={
                          messageErrors.name ? `${idPrefix}-msg-name-err` : undefined
                        }
                        className={`${INPUT_BASE} ${errorClass(Boolean(messageErrors.name))}`}
                      />
                      {messageErrors.name && (
                        <p
                          id={`${idPrefix}-msg-name-err`}
                          role="alert"
                          className="mt-2 text-[0.8rem] text-[#e5a296]"
                        >
                          {messageErrors.name}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor={`${idPrefix}-agency`} className={LABEL_BASE}>
                        Agency / Management (optional)
                      </label>
                      <input
                        id={`${idPrefix}-agency`}
                        type="text"
                        placeholder="e.g. Meridian Representation"
                        value={messageForm.agency}
                        onChange={(e) =>
                          setMessageForm((prev) => ({...prev, agency: e.target.value}))
                        }
                        className={INPUT_BASE}
                      />
                    </div>

                    <div>
                      <label htmlFor={`${idPrefix}-msg-email`} className={LABEL_BASE}>
                        Reply Email *
                      </label>
                      <input
                        id={`${idPrefix}-msg-email`}
                        type="email"
                        autoComplete="email"
                        placeholder="you@agency.com"
                        value={messageForm.email}
                        onChange={(e) => {
                          setMessageForm((prev) => ({...prev, email: e.target.value}));
                          setMessageErrors((prev) => ({...prev, email: undefined}));
                        }}
                        aria-invalid={Boolean(messageErrors.email)}
                        aria-describedby={
                          messageErrors.email ? `${idPrefix}-msg-email-err` : undefined
                        }
                        className={`${INPUT_BASE} ${errorClass(Boolean(messageErrors.email))}`}
                      />
                      {messageErrors.email && (
                        <p
                          id={`${idPrefix}-msg-email-err`}
                          role="alert"
                          className="mt-2 text-[0.8rem] text-[#e5a296]"
                        >
                          {messageErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-subject`} className={LABEL_BASE}>
                      Subject *
                    </label>
                    <input
                      id={`${idPrefix}-subject`}
                      type="text"
                      placeholder="e.g. Contract inquiry or client introduction"
                      value={messageForm.subject}
                      onChange={(e) => {
                        setMessageForm((prev) => ({...prev, subject: e.target.value}));
                        setMessageErrors((prev) => ({...prev, subject: undefined}));
                      }}
                      aria-invalid={Boolean(messageErrors.subject)}
                      aria-describedby={
                        messageErrors.subject ? `${idPrefix}-subject-err` : undefined
                      }
                      className={`${INPUT_BASE} ${errorClass(Boolean(messageErrors.subject))}`}
                    />
                    {messageErrors.subject && (
                      <p
                        id={`${idPrefix}-subject-err`}
                        role="alert"
                        className="mt-2 text-[0.8rem] text-[#e5a296]"
                      >
                        {messageErrors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor={`${idPrefix}-message`} className={LABEL_BASE}>
                      Message *
                    </label>
                    <textarea
                      id={`${idPrefix}-message`}
                      rows={5}
                      placeholder="Share details regarding the artist, availability, contract inquiry, or project."
                      value={messageForm.message}
                      onChange={(e) => {
                        setMessageForm((prev) => ({...prev, message: e.target.value}));
                        setMessageErrors((prev) => ({...prev, message: undefined}));
                      }}
                      aria-invalid={Boolean(messageErrors.message)}
                      aria-describedby={
                        messageErrors.message ? `${idPrefix}-message-err` : undefined
                      }
                      className={`${INPUT_BASE} resize-y ${errorClass(Boolean(messageErrors.message))}`}
                    />
                    {messageErrors.message && (
                      <p
                        id={`${idPrefix}-message-err`}
                        role="alert"
                        className="mt-2 text-[0.8rem] text-[#e5a296]"
                      >
                        {messageErrors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center bg-[#f2f0ea] px-7 py-3.5 text-[0.875rem] font-medium text-[#09090b] hover:bg-[#dfd2b6] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Prepare Direct Message
                    </button>
                    <p className="text-[0.8125rem] text-[#918d84]">
                      Direct to {HOUSE_EMAIL}
                    </p>
                  </div>
                </form>
              </div>
            )}

            {/* Quiet persisted receipts disclosure */}
            {savedSubmissions.length > 0 && (
              <div className="mt-12 pt-6 border-t border-[rgba(242,240,234,0.1)]">
                <button
                  type="button"
                  aria-expanded={historyOpen}
                  onClick={() => setHistoryOpen((open) => !open)}
                  className="w-full flex items-center justify-between gap-4 py-2 text-left text-[0.875rem] text-[#b8b4aa] hover:text-[#f2f0ea] transition-colors cursor-pointer"
                >
                  <span>
                    Saved Drafts &amp; Receipts{' '}
                    <span className="font-mono text-[0.8rem] tabular-nums text-[#c9b896] ml-1">
                      ({savedSubmissions.length})
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      historyOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {historyOpen && (
                  <ul className="mt-4 divide-y divide-[rgba(242,240,234,0.08)] border-t border-[rgba(242,240,234,0.08)]">
                    {savedSubmissions.map((item) => (
                      <li
                        key={item.id}
                        className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2 text-[0.78rem] text-[#918d84]">
                            <span className="font-mono tabular-nums text-[#c9b896]">
                              {item.reference}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {item.kind === 'portfolio'
                                ? 'Portfolio Submission'
                                : 'Direct Message'}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{formatShortDate(item.createdAt)}</span>
                          </div>
                          <p className="mt-1 text-[0.95rem] text-[#f2f0ea] truncate">
                            {item.title}
                          </p>
                          <p className="text-[0.8125rem] text-[#918d84] truncate">
                            {item.metaLine}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <a
                            href={item.mailtoHref}
                            className="inline-flex items-center gap-1.5 border border-[rgba(242,240,234,0.16)] px-3.5 py-2 text-[0.8rem] text-[#f2f0ea] hover:border-[#c9b896] hover:text-[#c9b896] transition-colors whitespace-nowrap"
                          >
                            <Mail className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                            Send Email
                          </a>
                          <button
                            type="button"
                            aria-label={`Remove '${item.title}'`}
                            onClick={() => onRemoveSubmission(item.id)}
                            className="inline-flex h-9 w-9 items-center justify-center text-[#918d84] hover:text-[#e5a296] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4 stroke-[1.5]" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
