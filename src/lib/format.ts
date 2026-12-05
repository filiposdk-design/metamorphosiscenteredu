import type { Program, ProgramMode, ProgramType } from '../data/programs';

const parse = (iso: string) => new Date(`${iso}T12:00:00`);

/** 15 Μαΐου 2027 */
export const longDate = (iso: string) =>
  new Intl.DateTimeFormat('el-GR', { day: 'numeric', month: 'long', year: 'numeric' }).format(parse(iso));

/** Νοέμβριος 2027 (nominative month) */
export const monthYear = (iso: string) => {
  const s = new Intl.DateTimeFormat('el-GR', { month: 'long', year: 'numeric' }).format(parse(iso));
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/** Μαΐ */
export const shortMonth = (iso: string) =>
  new Intl.DateTimeFormat('el-GR', { month: 'short' }).format(parse(iso)).replace('.', '');

export const dayNum = (iso: string) => String(parse(iso).getDate());
export const yearNum = (iso: string) => String(parse(iso).getFullYear());

export const monthKey = (iso: string) => iso.slice(0, 7);

/** "9,90 €" / "45 €" / "Δωρεάν" / "Κατόπιν επικοινωνίας" / null (pending) */
export const formatPrice = (price: number | 'request' | null) => {
  if (price === null) return null;
  if (price === 'request') return 'Κατόπιν επικοινωνίας';
  if (price === 0) return 'Δωρεάν';
  const fixed = Number.isInteger(price) ? String(price) : price.toFixed(2).replace('.', ',');
  return `${fixed} €`;
};

export const modeLabel: Record<ProgramMode, string> = {
  'in-person': 'Δια ζώσης',
  'online-live': 'Online ζωντανά',
  'online-self': 'Online στον δικό σου ρυθμό',
  flex: 'Δια ζώσης ή online',
  'online-home': 'Online ή στον χώρο σας',
};

export const typeLabel: Record<ProgramType, string> = {
  seminar: 'Σεμινάριο',
  workshop: 'Workshop',
  program: 'Πρόγραμμα',
  course: 'Μάθημα',
  cycle: 'Κύκλος συνεδριών',
  session: 'Ατομική συνεδρία',
};

export const programDateLabel = (p: Program) => {
  if (p.onDemand) return 'Με ραντεβού';
  if (!p.startDate) return null;
  return p.monthOnly ? monthYear(p.startDate) : longDate(p.startDate);
};

export const hoursLabel = (p: Program) => {
  if (!p.hours) return null;
  return `${p.hours} ${p.hours === 1 ? 'ώρα' : 'ώρες'}`;
};

/** Lower-case + strip Greek accents, for client-side search. */
export const searchable = (s: string) =>
  s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const plural = (n: number, [one, many]: [string, string]) => `${n} ${n === 1 ? one : many}`;
