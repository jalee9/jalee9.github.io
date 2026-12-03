// Refreshes src/data/credly.json from Jennifer's public Credly profile.
// Runs before every build on GitHub. If Credly can't be reached, the
// existing file is kept, so the build never fails because of Credly.
import { writeFile } from 'node:fs/promises';

const USER = 'jennifer-lee.353f040e';
const OUT = new URL('../src/data/credly.json', import.meta.url);

try {
  const res = await fetch(`https://www.credly.com/users/${USER}/badges.json?per=100`, {
    headers: { Accept: 'application/json' },
  });
  if (!res.ok) throw new Error(`Credly answered ${res.status}`);
  const { data } = await res.json();
  if (!Array.isArray(data) || data.length === 0) throw new Error('No badges returned');
  const badges = data.map((b) => ({
    id: b.id,
    name: b.badge_template?.name ?? 'Badge',
    issuer: b.issuer?.entities?.[0]?.entity?.name ?? '',
    issued: b.issued_at_date ?? '',
    image: b.image_url ?? b.badge_template?.image_url ?? '',
    url: `https://www.credly.com/badges/${b.id}`,
  }));
  const today = new Date().toISOString().slice(0, 10);
  await writeFile(OUT, JSON.stringify({ fetchedAt: today, source: 'credly', badges }, null, 1) + '\n');
  console.log(`Credly: saved ${badges.length} badges.`);
} catch (err) {
  console.warn(`Credly: kept the saved badges (${err.message}).`);
}
