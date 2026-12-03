import site from '../data/site.json';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/** "Apr 22, 2025", or "April 2026" when only the month is known. */
export function postDate(date: Date, precision: 'day' | 'month' = 'day') {
  const m = MONTHS[date.getUTCMonth()];
  if (precision === 'month') return `${m} ${date.getUTCFullYear()}`;
  return `${m.slice(0, 3)} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

/** A mailto link to Open Hours with a ready-made subject line. */
export function requestLink(subject: string, body = '') {
  const q = new URLSearchParams({ subject });
  if (body) q.set('body', body);
  return `mailto:${site.email}?${q.toString().replace(/\+/g, '%20')}`;
}

export function groupByYear<T>(items: T[], year: (i: T) => number) {
  const groups: { year: number; items: T[] }[] = [];
  for (const it of items) {
    const y = year(it);
    let g = groups.find((x) => x.year === y);
    if (!g) groups.push((g = { year: y, items: [] }));
    g.items.push(it);
  }
  return groups;
}

/* ---- Credly badges: friendlier names and groups ---- */
const NAME_FIXES: [RegExp, string][] = [
  [/^Fall \d{4} Working Connections – Intermediate AI \+ Cyber.*$/, 'Working Connections: Intermediate AI + Cyber'],
  [/^Google AI Essentials V1$/, 'Google AI Essentials'],
  [/^IT Specialist - Artificial Intelligence$/, 'IT Specialist: Artificial Intelligence (AI/ML)'],
  [/^Critical Career Skills - /, ''],
  [/^Cisco Certified Support Technician (Cybersecurity|IT Support).*$/, 'Cisco CCST $1'],
  [/^Adobe Certified Professional in Content Creation and Marketing Using Adobe Express$/, 'Adobe Certified Professional: Adobe Express'],
  [/^Data Analytics Core Concepts Certificate$/, 'Data Analytics Core Concepts'],
  [/^PMI Project Management Ready™$/, 'PMI Project Management Ready'],
];
const ISSUER_FIXES: Record<string, string> = {
  'Certiport, a Pearson VUE business': 'Certiport',
  'Wake Technical Community College': 'Wake Tech',
  'Association of International Certified Professional Accountants': 'AICPA',
};

export function badgeName(n: string) {
  for (const [re, to] of NAME_FIXES) if (re.test(n)) return n.replace(re, to);
  return n;
}
export function badgeIssuer(name: string, issuer: string) {
  if (issuer === 'Coursera' && /^Google/.test(name)) return 'Google · Coursera';
  return ISSUER_FIXES[issuer] ?? issuer;
}
export const BADGE_GROUPS = [
  { id: 'ai', label: 'AI & emerging technology' },
  { id: 'teach', label: 'Teaching & design' },
  { id: 'it', label: 'IT & cybersecurity' },
  { id: 'pro', label: 'Professional skills' },
];
export function badgeGroup(name: string) {
  if (/Cisco|CCST/i.test(name)) return 'it';
  if (/Teaching|Online Teaching|UX|Adobe Express/i.test(name)) return 'teach';
  if (/\bAI\b|Artificial Intelligence|Generative|Prompting/i.test(name)) return 'ai';
  return 'pro';
}
