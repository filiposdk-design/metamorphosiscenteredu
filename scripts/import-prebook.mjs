// Imports the personal-growth / skills services from the center's Prebook page.
//
//   npm run import:prebook
//
// Writes src/data/prebook-services.json and downloads each service image to
// public/images/services/<id>.webp. Re-run it whenever services change on Prebook.
// Which services appear on this site, and under which pillars, is decided by SELECTION below:
// therapy services (psychotherapy, hypnotherapy, trauma, addiction, assessments) are left
// on metamorphosiscenter.gr on purpose.

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SHOP_URL = 'https://www.prebook.gr/metamorphosiscentergr';
const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_JSON = path.join(ROOT, 'src/data/prebook-services.json');
const IMG_DIR = path.join(ROOT, 'public/images/services');

/** Prebook service id → pillars on this site (first one is the primary pillar). */
const SELECTION = {
  // Vivian Magalia
  1121: ['personal'],                 // Ψυχοεκπαίδευση
  1122: ['personal'],                 // Αύξησε την Αυτοπεποίθησή σου
  1131: ['personal'],                 // NLP Coaching Προσωπικής Ανάπτυξης
  1133: ['personal'],                 // Αναβλητικότητα
  1134: ['personal'],                 // Ενσυνειδητότητα
  1135: ['personal'],                 // Τεχνικές Χαλάρωσης
  1137: ['professional', 'personal'], // Business Coaching & Επαγγελματική Ανάπτυξη
  1138: ['personal'],                 // Wheel of Life
  1139: ['personal'],                 // Προσωπικές Συνεδρίες Αυτοενδυνάμωσης
  1322: ['personal'],                 // Hypnobirthing: Προετοιμασία Τοκετού (κύκλος)
  1325: ['personal'],                 // Αναπνοή & Ηρεμία
  1329: ['personal'],                 // Ενδυνάμωση και Ευεξία στην Τρίτη Ηλικία
  1330: ['personal'],                 // Hypnobirthing (συνεδρία)
  1336: ['personal', 'professional'], // NLP & Επικοινωνία
  1337: ['personal', 'professional'], // Life Coaching: Στόχοι, Ζωή & Καριέρα
  1864: ['professional', 'personal'], // Επαγγελματική Εξουθένωση & Προσωπικά Όρια
  1868: ['personal'],                 // Παίρνω Ανάσα – Άγχος & Στρες
  1869: ['personal'],                 // Ανθίζοντας: Αυτογνωσία & Νέα Αρχή
  1870: ['personal'],                 // Σπάσε τον Κύκλο της Αναβλητικότητας
  1871: ['personal'],                 // Αύξηση Αυτοπεποίθησης & Αυτοεκτίμησης
  1873: ['personal', 'professional'], // Φροντίζοντας τον Φροντιστή
  1874: ['personal'],                 // Νοητική Ενδυνάμωση 60+
  1875: ['personal'],                 // Συναισθήματα σε Ισορροπία
  1877: ['personal'],                 // Ήρεμη πριν τη Γέννα
  // Δώρα Κακαΐτσα
  1142: ['personal'],                 // Αφήγηση Εαυτού & Επαναπροσδιορισμός
  1143: ['personal', 'professional'], // Επαγγελματική Εξουθένωση (Burnout) & Αποκατάσταση
  1145: ['personal'],                 // Ψυχική Επανευθυγράμμιση – Εσωτερική Πυξίδα
  1146: ['personal'],                 // Όρια & Διεκδικητική Επικοινωνία
  1147: ['personal'],                 // Αυτοεκτίμηση & Αυτοπεποίθηση
  1148: ['personal'],                 // Γονεϊκή Χαρτογράφηση
  1149: ['professional', 'personal'], // Επαγγελματικός Προσανατολισμός με E-Mellon
  1150: ['personal'],                 // Συμβουλευτική Γονέων
  1151: ['personal'],                 // Συμβουλευτική Γονέων για Μαθησιακές Δυσκολίες
  1153: ['personal'],                 // Υπερβολική Χρήση Οθονών & Ψηφιακή Ισορροπία
  1159: ['personal'],                 // Επικοινωνία χωρίς Συγκρούσεις
  1316: ['professional'],             // Burnout Εκπαιδευτικών
  1317: ['personal'],                 // Μεταβατικές Φάσεις Ζωής
  1318: ['personal'],                 // Διαχείριση Θυμού & Έντονων Συναισθημάτων
  1319: ['personal'],                 // Γονείς: Μελέτη, Εξετάσεις & Σχολικό Άγχος
  1320: ['personal'],                 // Γονείς Εφήβων
  1338: ['professional'],             // Συνεργασία με Σχολεία
  // Δημήτρης Ταχματζίδης
  1339: ['personal'],                 // Διαχείριση «Δύσκολου» Παιδιού και Εφήβου
  // Σέβη Γεωργιάδου
  1164: ['personal'],                 // Συμβουλευτική Γονέων
  // Anna Baraka
  1172: ['online', 'personal'],       // Online Πρόγραμμα Ανάπτυξης
};

/** Prebook staff category → educator slug in src/data/educators.ts */
const EDUCATORS = {
  'Vivian Magalia': 'vivian-magalia',
  'Δώρα Κακαΐτσα': 'dora-kakaitsa',
  'Παναγιώτα Κανδήλα': 'panagiota-kandila',
  'Σέβη Γεωργιάδου': 'sevi-georgiadou',
  'Δημήτρης Ταχματζίδης': 'dimitris-tachmatzidis',
  'Γεωργία Τσουδερού': 'georgia-tsouderou',
  'Anna Baraka': 'anna-baraka',
};

const GREEK = {
  α: 'a', β: 'v', γ: 'g', δ: 'd', ε: 'e', ζ: 'z', η: 'i', θ: 'th', ι: 'i', κ: 'k', λ: 'l', μ: 'm', ν: 'n',
  ξ: 'x', ο: 'o', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'y', φ: 'f', χ: 'ch', ψ: 'ps', ω: 'o',
};
const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[α-ως]/g, (c) => GREEK[c] ?? c)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .split('-')
    .slice(0, 7)
    .join('-');

// Emoji and pictographs are dropped so the copy sits in the site's typography.
const stripEmoji = (s) => s.replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}\u{20E3}⇨➡►▶✔✅]/gu, '').replace(/\s{2,}/g, ' ').trim();
const fold = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

/** Prebook descriptions break lines mid-sentence. Rejoin them, then group into paragraphs and lists. */
function parseDescription(raw, title) {
  const BULLET = /^[•·▪●◦\-–]\s*/;
  const lines = raw.split(/\n+/).map(stripEmoji).filter(Boolean);
  /** @type {{ text: string; bullet: boolean }[]} */
  const merged = [];
  for (const line of lines) {
    const bullet = BULLET.test(line);
    const text = line.replace(BULLET, '');
    const prev = merged[merged.length - 1];
    const continues = !bullet && prev !== undefined && (/^[\p{Ll}«(,]/u.test(text) && !/[:]$/.test(prev.text) || prev.text.length < 4 || /[«(–-]$/.test(prev.text));
    if (continues) prev.text = `${prev.text} ${text}`.replace(/\s+([,.;:!])/g, '$1');
    else merged.push({ text, bullet });
  }
  // Drop a first line that only repeats the service title.
  if (merged.length > 1) {
    const a = fold(merged[0].text);
    const b = fold(title);
    if (a.startsWith(b.slice(0, 14)) || b.startsWith(a.slice(0, 14)) || (a.length < 40 && b.includes(a))) merged.shift();
  }
  const isHeading = (t) => (/:$/.test(t) && t.length < 90) || (t.length < 45 && !/[.!?;…»)]$/.test(t));
  const blocks = [];
  let list = null;
  let afterColon = false;
  for (const { text, bullet } of merged) {
    const item = bullet || ((afterColon || list) && !isHeading(text) && (text.length < 90 || (text.length < 140 && !/[.!?]$/.test(text))));
    if (item) {
      if (!list) {
        list = { type: 'ul', items: [] };
        blocks.push(list);
      }
      list.items.push(text.replace(/[.;,]$/, ''));
    } else {
      list = null;
      blocks.push({ type: isHeading(text) ? 'h' : 'p', text });
    }
    afterColon = !item && /:$/.test(text);
  }
  // Lead: the first real paragraph, cut at a sentence end near 240 characters.
  const firstP = blocks.find((b) => b.type === 'p' && b.text.length > 60) ?? blocks.find((b) => b.type === 'p');
  let lead = firstP ? firstP.text : '';
  if (lead.length > 260) {
    const cut = lead.slice(0, 260).search(/[.;!?…](?=[^.;!?…]*$)/);
    lead = cut > 80 ? lead.slice(0, cut + 1) : `${lead.slice(0, 240).replace(/\s+\S*$/, '')}…`;
  }
  return { lead, blocks };
}

function parseCharacteristics(chars, minutes, price) {
  const text = chars.join(' | ');
  const cycle = text.match(/Κύκλος\s+(\d+)\s+συνεδριών(?:\s*·\s*(\d+(?:[.,]\d+)?)\s*€)?/);
  const mode = /Online ή στον χώρο σας/.test(text)
    ? 'online-home'
    : /Δια ζώσης ή online/i.test(text)
      ? 'flex'
      : /Δια ζώσης/.test(text)
        ? 'in-person'
        : /Online/.test(text)
          ? 'online-live'
          : null;
  const onRequest = /Τιμή κατόπιν επικοινωνίας/.test(text);
  return {
    kind: cycle ? 'cycle' : 'session',
    sessions: cycle ? Number(cycle[1]) : 1,
    minutes,
    mode,
    price: onRequest ? 'request' : cycle?.[2] ? Number(cycle[2].replace(',', '.')) : price ?? 'request',
  };
}

async function main() {
  const html = await (await fetch(SHOP_URL, { headers: { 'user-agent': 'Mozilla/5.0 (site build script)' } })).text();
  const json = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/)?.[1];
  if (!json) throw new Error('Could not find Prebook page data. Has the page layout changed?');
  const services = JSON.parse(json).props.pageProps.initialData.services.data;

  await fs.mkdir(IMG_DIR, { recursive: true });
  const out = [];
  const usedSlugs = new Set();
  for (const [idStr, pillars] of Object.entries(SELECTION)) {
    const id = Number(idStr);
    const s = services.find((x) => x.id === id);
    if (!s) {
      console.warn(`! service ${id} is no longer on Prebook: skipped`);
      continue;
    }
    const a = s.attributes;
    if (a.archivedAt || a.hideFromMenu) {
      console.warn(`! service ${id} is archived or hidden on Prebook: skipped`);
      continue;
    }
    const educator = EDUCATORS[a.category];
    if (!educator) console.warn(`! service ${id}: unknown educator «${a.category}»`);

    let slug = slugify(a.name);
    if (usedSlugs.has(slug)) slug = `${slug}-${id}`;
    usedSlugs.add(slug);

    const facts = parseCharacteristics((a.characteristics ?? []).map((c) => c.label), a.duration_minutes, a.price);
    const { lead, blocks } = parseDescription(a.description ?? '', a.name);

    let image = null;
    const photoUrl = a.photo?.data?.attributes?.url;
    if (photoUrl) {
      const file = path.join(IMG_DIR, `${id}.webp`);
      try {
        const buf = Buffer.from(await (await fetch(photoUrl)).arrayBuffer());
        await sharp(buf).resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 78 }).toFile(file);
        image = `/images/services/${id}.webp`;
      } catch (err) {
        console.warn(`! service ${id}: image download failed (${err.message})`);
      }
    }

    out.push({
      id,
      slug,
      title: a.name.trim(),
      educator: educator ?? null,
      pillars,
      ...facts,
      payment: a.acceptedPaymentMethods ?? [],
      lead,
      blocks,
      image,
    });
    console.log(`✓ ${id} ${a.name}`);
  }

  await fs.writeFile(OUT_JSON, `${JSON.stringify(out, null, 2)}\n`);
  console.log(`\nWrote ${out.length} services to ${path.relative(ROOT, OUT_JSON)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
