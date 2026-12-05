import { site } from '../lib/site';

export type LibraryKind = 'ebook' | 'toolkit';

export interface LibraryItem {
  slug: string;
  title: string;
  subtitle?: string;
  author: string;
  kind: LibraryKind;
  forProfessionals: boolean;
  price: number;
  cardLine: string;
  eyebrow: string;
  lead: string;
  buyLabel: string;
  buyUrl: string;
  /** Lives on the parent site: card links out instead of to a page here. */
  external?: boolean;
  cover: { bg: string; fg: string; accent: string; label: string };
  /** Real cover artwork (square), shown on the item page instead of the typographic cover. */
  coverImage?: { src: string; alt: string };
  /** Promotional overview image of everything included, shown under the contents list. */
  preview?: { src: string; alt: string; width: number; height: number };
  contentsTitle?: string;
  contents?: string[];
  bonusesTitle?: string;
  bonuses?: string[];
  story?: { title: string; body: string };
  audience?: { title: string; items: { strong: string; text: string }[] | string };
  format: string;
  disclaimer: string;
  crossSell?: { text: string; href: string };
  pending?: string[];
}

export const library: LibraryItem[] = [
  {
    slug: 'ola-osa-empatha',
    title: 'Όλα όσα ΕΜ(Π)ΑΘΑ',
    subtitle: 'Από όσα έπαθα, σε όσα έμαθα.',
    author: 'Vivian Magalia',
    kind: 'ebook',
    forProfessionals: false,
    price: 9.9,
    cardLine: '60 αποφθέγματα ζωής σε 5 ενότητες, από τη Vivian Magalia.',
    eyebrow: 'E-book · Vivian Magalia',
    lead: '60 αποφθέγματα γεννημένα από πραγματικές εμπειρίες, σε πέντε ενότητες. Ένα βιβλίο που δεν διαβάζεις μονορούφι: το ανοίγεις στη σελίδα που σου μιλά σήμερα.',
    buyLabel: 'Απόκτησέ το',
    buyUrl: site.prebook.product(78),
    cover: { bg: '#2E2633', fg: '#FAF7F4', accent: '#C9A46A', label: 'E-BOOK' },
    coverImage: { src: '/images/library/ola-osa-empatha-cover.webp', alt: 'Εξώφυλλο του e-book «Όλα όσα ΕΜ(Π)ΑΘΑ» με τη Vivian Magalia' },
    contentsTitle: 'Τι θα βρεις μέσα',
    contents: [
      'Αυτογνωσία και προσωπική αξία',
      'Σκέψη, επιλογές και ευθύνη',
      'Σχέσεις και όρια',
      'Πληγές, παρελθόν και απελευθέρωση',
      'Ανθεκτικότητα και νέα αρχή',
    ],
    story: {
      title: 'Δεν είναι ακόμη ένα βιβλίο αυτοβελτίωσης',
      body: 'Δεν θα βρεις θεωρίες ή συνταγές. Θα βρεις σκέψεις που γεννήθηκαν μέσα από δυσκολίες και επιλογές: μια φράση τη φορά, για να σταθείς, να τη συνδέσεις με τη δική σου ζωή και να αποφασίσεις το επόμενο βήμα σου.',
    },
    audience: {
      title: 'Για ποιον είναι',
      items: 'Για όποιον/όποια περνά μια περίοδο αλλαγής, χρειάζεται λίγη έμπνευση ή αγαπά τις σύντομες σκέψεις με νόημα.',
    },
    format: 'Ψηφιακή έκδοση (PDF), όχι έντυπο. Μετά την αγορά λαμβάνεις στο email σου σύνδεσμο λήψης. Στην παραγγελία επίλεξε «Παραλαβή»: δεν χρειάζεται να έρθεις στο κέντρο.',
    disclaimer: 'Το βιβλίο προσφέρει προσωπικό προβληματισμό και ενθάρρυνση· δεν υποκαθιστά την εξατομικευμένη ψυχολογική υποστήριξη.',
  },
  {
    slug: 'krato-ton-nou-mou-energo',
    title: 'Κρατώ τον Νου μου Ενεργό',
    subtitle: 'Νοητική ενδυνάμωση για την τρίτη ηλικία',
    author: 'Metamorphosis Center',
    kind: 'toolkit',
    forProfessionals: true,
    price: 24.9,
    cardLine: '5 τόμοι νοητικής ενδυνάμωσης για την τρίτη ηλικία + 7 δώρα.',
    eyebrow: 'Ψηφιακή συλλογή · Νοητική ενδυνάμωση',
    lead: '85 σελίδες δραστηριοτήτων μνήμης, προσοχής, γλώσσας και δημιουργικότητας για την τρίτη ηλικία, έτοιμες να τις εκτυπώσεις όσες φορές χρειαστείς. Μαζί, 7 δώρα.',
    buyLabel: 'Απόκτησέ τη',
    buyUrl: site.prebook.product(74),
    cover: { bg: '#DCD1E8', fg: '#53405D', accent: '#91365D', label: 'ΣΥΛΛΟΓΗ' },
    preview: { src: '/images/library/krato-ton-nou-mou-energo-collection.webp', alt: 'Τα πέντε τεύχη της συλλογής «Κρατώ τον Νου μου Ενεργό» μαζί με τα δώρα που περιλαμβάνει', width: 1200, height: 800 },
    contentsTitle: '5 θεματικοί τόμοι',
    contents: [
      'Τόμος 1: Μνήμη',
      'Τόμος 2: Προσοχή & Παρατηρητικότητα',
      'Τόμος 3: Γλώσσα & Επικοινωνία',
      'Τόμος 4: Δημιουργικότητα',
      'Τόμος 5: Κοινωνική Σύνδεση',
    ],
    bonusesTitle: 'Και 7 δώρα μαζί',
    bonuses: [
      'Βιβλίο «Ζω με το Πάρκινσον: Κάθε μέρα ένα βήμα»',
      'Βιβλίο «Άνοια & Αλτσχάιμερ»',
      'Ημερολόγιο Μνήμης 30 ημερών',
      '20 Κάρτες Νοητικής Ενδυνάμωσης',
      '20 επιπλέον Κάρτες Μνήμης (40 συνολικά)',
      '«Χέρια σε Δράση»: νευροκίνηση με βίντεο',
      '«Μια Στιγμή Ηρεμίας»: αναπνοές και χαλάρωση με ηχητική καθοδήγηση',
    ],
    audience: {
      title: 'Για ποιους είναι',
      items: [
        { strong: 'Οικογένειες και φροντιστές', text: 'που θέλουν δομημένες δραστηριότητες για το σπίτι.' },
        { strong: 'Επαγγελματίες και δομές', text: '(ΚΑΠΗ, κέντρα ημέρας, μονάδες φροντίδας), για ατομική ή ομαδική χρήση.' },
        { strong: 'Ανθρώπους μεγαλύτερης ηλικίας', text: 'που θέλουν να κρατούν τον νου τους σε εγρήγορση.' },
      ],
    },
    format: 'Ψηφιακή συλλογή (PDF, βίντεο, ήχος), όχι έντυπο βιβλίο. Μετά την αγορά τα αρχεία έρχονται στο email σου, για να τα αποθηκεύσεις και να τα εκτυπώνεις όσες φορές θέλεις. Στην παραγγελία επίλεξε «Παραλαβή».',
    disclaimer: 'Το υλικό έχει εκπαιδευτικό και υποστηρικτικό χαρακτήρα. Δεν υποκαθιστά την ιατρική αξιολόγηση, διάγνωση ή θεραπεία.',
    crossSell: {
      text: 'Δουλεύεις με ανθρώπους 55+; Δες το πρόγραμμα «Μεταγνωσιακή Θεραπεία στην Ώριμη Ηλικία 55+»',
      href: '/programmata/metagnosiaki-therapeia-orimi-ilikia-55/',
    },
  },
  {
    slug: 'goneas-me-epignosi',
    title: 'Γονέας με Επίγνωση',
    subtitle: 'Γονεϊκότητα με σύνδεση',
    author: 'Metamorphosis Center',
    kind: 'ebook',
    forProfessionals: false,
    price: 50,
    cardLine: 'Οδηγός για μια γονεϊκότητα με σύνδεση και αυτογνωσία.',
    eyebrow: 'E-book',
    lead: 'Οδηγός για μια γονεϊκότητα με σύνδεση και αυτογνωσία.',
    buyLabel: 'Απόκτησέ το',
    buyUrl: 'https://metamorphosiscenter.gr/online-shop/goneas-me-epignwsh/',
    external: true,
    cover: { bg: '#91365D', fg: '#FAF7F4', accent: '#D9A3B5', label: 'E-BOOK' },
    format: 'Ψηφιακή έκδοση.',
    disclaimer: '',
    pending: ['Μεταφορά της πώλησης στο Prebook'],
  },
];

export const ownLibrary = library.filter((i) => !i.external);
export const libraryHref = (i: LibraryItem) => (i.external ? i.buyUrl : `/vivliothiki/${i.slug}/`);
