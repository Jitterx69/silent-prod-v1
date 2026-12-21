import {HOUSE_EMAIL, TRACK_OPTIONS, type TrackId} from '../data/houseData';

export type SubmissionKind = 'portfolio' | 'message';

export interface PortfolioFormInput {
  track: TrackId;
  name: string;
  email: string;
  projectTitle: string;
  portfolioUrl: string;
  note: string;
  availability: string;
  representation: string;
}

export interface MessageFormInput {
  senderRole: string;
  name: string;
  agency: string;
  email: string;
  subject: string;
  message: string;
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

export interface SubmissionRecord {
  id: string;
  reference: string;
  kind: SubmissionKind;
  createdAt: string;
  name: string;
  email: string;
  title: string;
  subtitle: string;
  body: string;
  url?: string;
  metaLine: string;
  mailtoHref: string;
  formattedText: string;
}

const STORAGE_KEY = 'silent_productions_submissions_v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_PATTERN.test(value.trim());
}

export function isValidHttpUrl(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function validatePortfolioForm(
  input: PortfolioFormInput,
): ValidationErrors<keyof PortfolioFormInput> {
  const errors: ValidationErrors<keyof PortfolioFormInput> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  if (!isValidEmail(input.email)) {
    errors.email = 'Please provide a valid email address.';
  }

  if (input.projectTitle.trim().length < 2) {
    errors.projectTitle = 'Please add a project title or reel label.';
  }

  if (!isValidHttpUrl(input.portfolioUrl)) {
    errors.portfolioUrl = 'Include a complete link starting with https:// or http://.';
  }

  if (input.note.trim().length < 20) {
    errors.note = 'Please share a brief note or logline (at least 20 characters).';
  }

  return errors;
}

export function validateMessageForm(
  input: MessageFormInput,
): ValidationErrors<keyof MessageFormInput> {
  const errors: ValidationErrors<keyof MessageFormInput> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'Please enter your name.';
  }

  if (!isValidEmail(input.email)) {
    errors.email = 'Please provide a valid reply email address.';
  }

  if (input.subject.trim().length < 3) {
    errors.subject = 'Please add a brief subject line.';
  }

  if (input.message.trim().length < 15) {
    errors.message = 'Please write a short message (at least 15 characters).';
  }

  return errors;
}

export function getTrackLabel(track: TrackId): string {
  return TRACK_OPTIONS.find((item) => item.value === track)?.label ?? track;
}

export function generateReferenceCode(
  date: Date = new Date(),
  seed: number = Math.floor(Math.random() * 9000) + 1000,
): string {
  const year = date.getFullYear();
  const normalized = Math.abs(Math.floor(seed)) % 10000;
  const suffix = String(normalized).padStart(4, '0');
  return `SP-${year}-${suffix}`;
}

export function formatSubmissionText(params: {
  reference: string;
  kind: SubmissionKind;
  name: string;
  email: string;
  title: string;
  subtitle: string;
  body: string;
  url?: string;
  availability?: string;
  representation?: string;
}): string {
  const header =
    params.kind === 'portfolio'
      ? `Silent Productions — Portfolio & Pitch Deck Submission`
      : `Silent Productions — Direct Inquiry`;

  const lines = [
    header,
    `Reference: ${params.reference}`,
    `From: ${params.name.trim()} <${params.email.trim()}>`,
    params.kind === 'portfolio'
      ? `Track: ${params.subtitle}`
      : `Sender Role: ${params.subtitle}`,
    params.kind === 'portfolio'
      ? `Project / Reel: ${params.title.trim()}`
      : `Subject: ${params.title.trim()}`,
  ];

  if (params.url?.trim()) {
    lines.push(`Link: ${params.url.trim()}`);
  }
  if (params.availability?.trim()) {
    lines.push(`Availability / Location: ${params.availability.trim()}`);
  }
  if (params.representation?.trim()) {
    lines.push(`Representation: ${params.representation.trim()}`);
  }

  lines.push('', params.body.trim());
  return lines.join('\n');
}

export function buildMailtoHref(
  subject: string,
  body: string,
  recipient: string = HOUSE_EMAIL,
): string {
  const encodedSubject = encodeURIComponent(subject.trim());
  const encodedBody = encodeURIComponent(body.trim());
  return `mailto:${recipient}?subject=${encodedSubject}&body=${encodedBody}`;
}

export function createPortfolioRecord(
  input: PortfolioFormInput,
  now: Date = new Date(),
  referenceSeed?: number,
): SubmissionRecord {
  const reference = generateReferenceCode(now, referenceSeed);
  const trackLabel = getTrackLabel(input.track);
  const formattedText = formatSubmissionText({
    reference,
    kind: 'portfolio',
    name: input.name,
    email: input.email,
    title: input.projectTitle,
    subtitle: trackLabel,
    body: input.note,
    url: input.portfolioUrl,
    availability: input.availability,
    representation: input.representation,
  });
  const mailSubject = `[${trackLabel}] ${input.projectTitle.trim()} (${reference})`;
  const metaParts = [trackLabel];
  if (input.availability.trim()) {
    metaParts.push(input.availability.trim());
  }
  if (input.representation.trim()) {
    metaParts.push(`Rep: ${input.representation.trim()}`);
  }

  return {
    id: `${reference}-${now.getTime()}`,
    reference,
    kind: 'portfolio',
    createdAt: now.toISOString(),
    name: input.name.trim(),
    email: input.email.trim(),
    title: input.projectTitle.trim(),
    subtitle: trackLabel,
    body: input.note.trim(),
    url: input.portfolioUrl.trim(),
    metaLine: metaParts.join(' · '),
    mailtoHref: buildMailtoHref(mailSubject, formattedText),
    formattedText,
  };
}

export function createMessageRecord(
  input: MessageFormInput,
  now: Date = new Date(),
  referenceSeed?: number,
): SubmissionRecord {
  const reference = generateReferenceCode(now, referenceSeed);
  const subtitle = input.agency.trim()
    ? `${input.senderRole} — ${input.agency.trim()}`
    : input.senderRole;
  const formattedText = formatSubmissionText({
    reference,
    kind: 'message',
    name: input.name,
    email: input.email,
    title: input.subject,
    subtitle,
    body: input.message,
  });
  const mailSubject = `[Direct Inquiry] ${input.subject.trim()} (${reference})`;

  return {
    id: `${reference}-${now.getTime()}`,
    reference,
    kind: 'message',
    createdAt: now.toISOString(),
    name: input.name.trim(),
    email: input.email.trim(),
    title: input.subject.trim(),
    subtitle,
    body: input.message.trim(),
    metaLine: subtitle,
    mailtoHref: buildMailtoHref(mailSubject, formattedText),
    formattedText,
  };
}

export function prependSubmission(
  list: SubmissionRecord[],
  record: SubmissionRecord,
  limit: number = 12,
): SubmissionRecord[] {
  return [record, ...list.filter((item) => item.id !== record.id)].slice(0, limit);
}

export function removeSubmissionById(
  list: SubmissionRecord[],
  id: string,
): SubmissionRecord[] {
  return list.filter((item) => item.id !== id);
}

export function loadSubmissions(): SubmissionRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is SubmissionRecord =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as SubmissionRecord).id === 'string' &&
        typeof (item as SubmissionRecord).reference === 'string' &&
        typeof (item as SubmissionRecord).title === 'string' &&
        typeof (item as SubmissionRecord).mailtoHref === 'string',
    );
  } catch {
    return [];
  }
}

export function saveSubmissions(list: SubmissionRecord[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // Ignore storage quota or private-mode failures gracefully.
  }
}

export function formatShortDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}
