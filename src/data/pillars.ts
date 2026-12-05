export type PillarId = 'professional' | 'seminars' | 'online' | 'personal' | 'library';

export interface Pillar {
  id: PillarId;
  slug: string; // used in ?pylonas=
  title: string;
  english: string;
  line: string;
  menuLine: string;
  image: string;
  imageAlt: string;
  counterNoun: [string, string]; // singular, plural
  href: string;
}

export const pillars: Pillar[] = [
  {
    id: 'professional',
    slug: 'epaggelmatiki-epimorfosi',
    title: 'Επαγγελματική Επιμόρφωση',
    english: 'Professional Development',
    line: 'Εξειδικευμένα προγράμματα για επαγγελματίες ψυχικής υγείας, φροντιστές, νοσηλευτές και εκπαιδευτικούς, με παρουσιάσεις περιστατικών και βεβαίωση παρακολούθησης.',
    menuLine: 'Για θεραπευτές, φροντιστές και εκπαιδευτικούς',
    image: '/images/placeholder/pillar-professional.webp',
    imageAlt: 'Επαγγελματίες παρακολουθούν σεμινάριο σε αίθουσα',
    counterNoun: ['πρόγραμμα', 'προγράμματα'],
    href: '/programmata/?pylonas=epaggelmatiki-epimorfosi',
  },
  {
    id: 'seminars',
    slug: 'seminaria-workshops',
    title: 'Σεμινάρια & Workshops',
    english: 'Seminars & Workshops',
    line: 'Βιωματικά εργαστήρια, διαλέξεις και ημερίδες σε μικρές ομάδες.',
    menuLine: 'Βιωματικά εργαστήρια και ημερίδες',
    image: '/images/placeholder/pillar-seminars.webp',
    imageAlt: 'Εισηγήτρια συζητά με μικρή ομάδα συμμετεχόντων',
    counterNoun: ['πρόγραμμα', 'προγράμματα'],
    href: '/programmata/?pylonas=seminaria-workshops',
  },
  {
    id: 'online',
    slug: 'online-ekpaidefseis',
    title: 'Online Εκπαιδεύσεις',
    english: 'Online Learning',
    line: 'Ζωντανά μαθήματα ή μαγνητοσκοπημένα, στον δικό σου ρυθμό.',
    menuLine: 'Ζωντανά ή στον δικό σου ρυθμό',
    image: '/images/placeholder/pillar-online.webp',
    imageAlt: 'Online μάθημα σε φορητό υπολογιστή',
    counterNoun: ['μάθημα', 'μαθήματα'],
    href: '/programmata/?pylonas=online-ekpaidefseis',
  },
  {
    id: 'personal',
    slug: 'prosopiki-anaptyxi',
    title: 'Προσωπική Ανάπτυξη',
    english: 'Personal Growth',
    line: 'Αυτογνωσία, ενδυνάμωση, συναισθηματική νοημοσύνη και δεξιότητες ζωής.',
    menuLine: 'Αυτογνωσία, ενδυνάμωση, δεξιότητες ζωής',
    image: '/images/placeholder/pillar-personal.webp',
    imageAlt: 'Γυναίκα γράφει σε ημερολόγιο αυτογνωσίας',
    counterNoun: ['πρόγραμμα', 'προγράμματα'],
    href: '/programmata/?pylonas=prosopiki-anaptyxi',
  },
  {
    id: 'library',
    slug: 'vivliothiki',
    title: 'Ψηφιακή Βιβλιοθήκη',
    english: 'Digital Library',
    line: 'E-books, οδηγοί, φύλλα εργασίας και πρακτικά εργαλεία, στο email σου σε λίγα λεπτά.',
    menuLine: 'E-books, οδηγοί και φύλλα εργασίας',
    image: '/images/placeholder/pillar-library.webp',
    imageAlt: 'Ψηφιακό βιβλίο σε tablet δίπλα σε βιβλία',
    counterNoun: ['τίτλος', 'τίτλοι'],
    href: '/vivliothiki/',
  },
];

export const pillarById = (id: PillarId) => pillars.find((p) => p.id === id)!;
