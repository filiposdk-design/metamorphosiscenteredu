import type { PillarId } from './pillars';
import { site } from '../lib/site';
import prebookServices from './prebook-services.json';

export type ProgramType = 'seminar' | 'workshop' | 'program' | 'course' | 'cycle' | 'session';
export type ProgramMode = 'in-person' | 'online-live' | 'online-self' | 'flex' | 'online-home';

/** Long description imported from Prebook, already split into paragraphs, sub-headings and lists. */
export type AboutBlock = { type: 'p' | 'h'; text: string } | { type: 'ul'; items: string[] };

export interface Module {
  title: string;
  meta?: string;
  body: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface Program {
  slug: string;
  title: string;
  /** Optional marketing H1 when it differs from the catalogue title. */
  headline?: string;
  eyebrow: string;
  pillars: PillarId[];
  type: ProgramType;
  /** `null` = not yet confirmed by the client. */
  mode: ProgramMode | null;
  educator?: string;
  /** ISO date of the first session. */
  startDate?: string;
  /** ISO date of the last session (used to hide finished programs). */
  endDate?: string;
  /** Only the month is known: show "Νοέμβριος 2027" instead of a day. */
  monthOnly?: boolean;
  /** Booked as appointments whenever it suits the participant (no fixed start date). */
  onDemand?: boolean;
  hours?: number;
  hoursNote?: string;
  hoursPending?: boolean;
  schedule?: string;
  groupSize?: string;
  certificate?: boolean;
  followUp?: string;
  /** How Prebook takes payment: online by card, as a package of sessions, or at the center. */
  payment?: 'online' | 'package' | 'in-person';
  /** Price in euro. `0` = free. `'request'` = «Τιμή κατόπιν επικοινωνίας» (as on Prebook). `null` = pending confirmation. */
  price: number | 'request' | null;
  lessons?: string;
  lead: string;
  about?: AboutBlock[];
  forWhom?: string;
  image: string;
  imageAlt: string;
  outcomes?: string[];
  modules?: Module[];
  qualifierYes?: string[];
  qualifierNo?: string[];
  faq?: Faq[];
  note?: string;
  /** Prebook booking link (own page) */
  bookingUrl?: string;
  /** Lives on the parent site's LMS: the card links out instead of to a page here. */
  externalUrl?: string;
  /** Short list of the data points the client still has to confirm. */
  pending?: string[];
}

const curated: Program[] = [
  {
    slug: 'metagnosiaki-therapeia-orimi-ilikia-55',
    title: 'Μεταγνωσιακή Θεραπεία & Τεχνικές στην Ώριμη Ηλικία 55+',
    eyebrow: 'Επαγγελματική Επιμόρφωση · Ετήσιο πρόγραμμα',
    pillars: ['professional'],
    type: 'program',
    mode: 'online-live',
    educator: 'georgia-tsouderou',
    startDate: '2027-05-15',
    endDate: '2027-06-13',
    hours: 20,
    hoursNote: '3 διήμερα',
    hoursPending: true,
    schedule: '3 διήμερα Σαββατοκύριακου',
    groupSize: 'Κάτω των 10 ατόμων',
    certificate: true,
    followUp: 'Follow-up έως 2 μήνες',
    price: 'request',
    lead: 'Μάθε να εφαρμόζεις τεκμηριωμένες τεχνικές μεταγνωσιακής θεραπείας στο άγχος, την κατάθλιψη και τις διαταραχές διάθεσης ενηλίκων 55+. Online, σε τρία διήμερα, με ομάδες κάτω των 10 ατόμων και follow-up έως 2 μήνες για τα δικά σου περιστατικά.',
    forWhom: 'Για ψυχοθεραπευτές, φροντιστές, νοσηλευτές και προσωπικό δομών τρίτης ηλικίας.',
    image: '/images/programs/metagnosiaki-therapeia-orimi-ilikia-55.webp',
    imageAlt: 'Χέρι που στηρίζει το χέρι ηλικιωμένου ανθρώπου',
    outcomes: [
      'Εξηγείς πώς λειτουργεί το μεταγνωσιακό μοντέλο και πού διαφέρει από την κλασική CBT.',
      'Χρησιμοποιείς ψυχομετρικά εργαλεία για να αξιολογείς την ανησυχία και τη μηρυκαστική σκέψη.',
      'Εφαρμόζεις την αποδεσμευμένη ενσυνειδητότητα (detached mindfulness), την τεχνική εκπαίδευσης της προσοχής (ATT) και την αναβολή της ανησυχίας.',
      'Προσαρμόζεις τις τεχνικές στις ιδιαίτερες ανάγκες ενηλίκων 55+.',
      'Συζητάς τα δικά σου περιστατικά με την εκπαιδεύτρια, έως 2 μήνες μετά το πρόγραμμα.',
    ],
    modules: [
      { title: 'Εισαγωγή στη μεταγνωσιακή θεραπεία', meta: '15–16 Μαΐου 2027 · 8 ώρες', body: 'Οι βάσεις του μοντέλου. Αποτελεσματικότητα στο κλινικό πλαίσιο. Ψυχομετρικά εργαλεία αξιολόγησης.' },
      { title: 'Άγχος, κατάθλιψη και διαταραχές διάθεσης', meta: '29–30 Μαΐου 2027 · 8 ώρες', body: 'Η μεταγνωσιακή θεραπεία στην πράξη. Κλινικές δοκιμές και αποτελέσματα σε ενήλικες ώριμης ηλικίας 55+.' },
      { title: 'Τεχνικές και εφαρμογή', meta: '12–13 Ιουνίου 2027 · 8 ώρες', body: 'Detached mindfulness, attention training technique, postpone worry και άλλες τεχνικές, με εξάσκηση σε ομάδα.' },
      { title: 'Follow-up', meta: 'Έως 2 μήνες μετά', body: 'Παρακολούθηση ατομικών περιστατικών με την εκπαιδεύτρια.' },
    ],
    qualifierYes: [
      'Δουλεύεις με ανθρώπους 55+, σε δομή, σε μονάδα φροντίδας ή ιδιωτικά.',
      'Θέλεις τεχνικές που μπορείς να εφαρμόσεις άμεσα, όχι μόνο θεωρία.',
      'Σε ενδιαφέρει να συζητήσεις πραγματικά περιστατικά σε μικρή ομάδα.',
    ],
    qualifierNo: [
      'Αναζητάς ατομική θεραπεία για τον εαυτό σου.',
      'Δεν μπορείς να παρακολουθήσεις και τα τρία διήμερα.',
    ],
    faq: [
      { q: 'Πρέπει να παρακολουθήσω και τα 3 διήμερα;', a: 'Ναι, για να λάβεις βεβαίωση παρακολούθησης.' },
      { q: 'Μπορεί να δηλώσει συμμετοχή μια δομή για περισσότερα μέλη;', a: 'Ναι. Επικοινώνησε μαζί μας για ομαδική εγγραφή φορέα.' },
    ],
    bookingUrl: site.prebook.service(1880),
    pending: ['Σύνολο ωρών: το Prebook γράφει 20 ώρες, αλλά τα τρία διήμερα των 8 ωρών κάνουν 24', 'Μορφή του follow-up (online συναντήσεις; email;)'],
  },
  {
    slug: 'fainomenologia-psychiki-ygeia',
    title: 'Φαινομενολογία στην Ψυχική Υγεία',
    headline: 'Φαινομενολογία στην Ψυχική Υγεία: Ποιοτικές Μεθοδολογίες & Θεραπευτικές Παρεμβάσεις',
    eyebrow: 'Επαγγελματική Επιμόρφωση · Ετήσιο σεμινάριο',
    pillars: ['professional'],
    type: 'seminar',
    mode: 'online-live',
    educator: 'georgia-tsouderou',
    startDate: '2027-09-25',
    endDate: '2027-10-31',
    hours: 20,
    hoursNote: '3 διήμερα',
    hoursPending: true,
    schedule: '3 διήμερα Σαββατοκύριακου',
    groupSize: 'Κάτω των 15 ατόμων',
    certificate: true,
    price: 'request',
    lead: 'Από τη φιλοσοφία στην κλινική πράξη: πώς η φαινομενολογία αλλάζει τον τρόπο που κατανοούμε και θεραπεύουμε το τραύμα. Online, σε τρία διήμερα, με παρουσιάσεις περιστατικών και διαδραστικές πρακτικές.',
    forWhom: 'Για επαγγελματίες ψυχικής υγείας που θέλουν να εμβαθύνουν στις ποιοτικές και φαινομενολογικές προσεγγίσεις.',
    image: '/images/programs/fainomenologia-psychiki-ygeia.webp',
    imageAlt: 'Ανοιχτά βιβλία και σημειώσεις σε τραπέζι στο φως του απογεύματος',
    outcomes: [
      'Κατανοείς τη μετάβαση της φαινομενολογίας από τη φιλοσοφία στην ψυχολογία.',
      'Εφαρμόζεις φαινομενολογικές μεθοδολογίες στην κλινική πρακτική.',
      'Γνωρίζεις τις νεότερες ποιοτικές προσεγγίσεις στη θεραπεία τραύματος.',
      'Συζητάς και σχολιάζεις περιστατικά σε μικρή ομάδα.',
    ],
    modules: [
      { title: 'Εισαγωγή: από τη φιλοσοφία στην ψυχολογία', meta: '25–26 Σεπτεμβρίου 2027 · 8 ώρες', body: 'Οι βασικές έννοιες της φαινομενολογίας και η πορεία τους προς την ψυχολογία.' },
      { title: 'Εφαρμογή σε κλινικές πρακτικές', meta: '16–17 Οκτωβρίου 2027 · 8 ώρες', body: 'Η φαινομενολογία σε κλινικές πρακτικές και μεθοδολογίες στην ψυχική υγεία.' },
      { title: 'Ποιοτική έρευνα και θεραπεία τραύματος', meta: '30–31 Οκτωβρίου 2027 · 8 ώρες', body: 'Νεότερες εξελίξεις και προσεγγίσεις στην ποιοτική έρευνα υπό το πρίσμα της φαινομενολογίας στη θεραπεία τραύματος. Συζητάμε, σχολιάζουμε, προτείνουμε.' },
    ],
    qualifierYes: [
      'Εργάζεσαι ή εκπαιδεύεσαι στην ψυχική υγεία.',
      'Θέλεις να συνδέσεις τη θεωρία με την κλινική σου πράξη.',
      'Σε ενδιαφέρει η ποιοτική έρευνα και η θεραπεία τραύματος.',
    ],
    qualifierNo: [
      'Αναζητάς ατομική θεραπεία για τον εαυτό σου.',
      'Θέλεις μια σύντομη, γενική εισαγωγή: δες το «Φαινομενολογική Ψυχολογία & Κλινικές Πρακτικές».',
    ],
    faq: [
      { q: 'Πρέπει να παρακολουθήσω και τα 3 διήμερα;', a: 'Ναι, για να λάβεις βεβαίωση παρακολούθησης.' },
      { q: 'Υπάρχει παρουσίαση περιστατικών;', a: 'Ναι. Το σεμινάριο περιλαμβάνει παρουσιάσεις περιστατικών και διαδραστικές πρακτικές.' },
    ],
    bookingUrl: site.prebook.service(1878),
    pending: ['Σύνολο ωρών: το Prebook γράφει 20 ώρες, αλλά τα τρία διήμερα των 8 ωρών κάνουν 24'],
  },
  {
    slug: 'fainomenologiki-psychologia-klinikes-praktikes',
    title: 'Φαινομενολογική Ψυχολογία & Κλινικές Πρακτικές',
    headline: 'Φαινομενολογική Ψυχολογία & Κλινικές Πρακτικές: «Μοντέλα Θεραπείας Ι»',
    eyebrow: 'Επαγγελματική Επιμόρφωση · Εισαγωγικό σεμινάριο',
    pillars: ['professional'],
    type: 'seminar',
    mode: 'online-live',
    educator: 'georgia-tsouderou',
    startDate: '2027-11-01',
    endDate: '2027-12-31',
    monthOnly: true,
    hours: 12,
    schedule: 'Σάββατο ανά δύο εβδομάδες',
    groupSize: 'Κάτω των 15 ατόμων',
    certificate: true,
    price: 'request',
    lead: 'Μια καθαρή, δομημένη εισαγωγή στη φαινομενολογική ψυχολογία, από τον Husserl ως τις σύγχρονες κλινικές εφαρμογές. 12 ώρες online, Σάββατο ανά δύο εβδομάδες.',
    forWhom: 'Για επαγγελματίες και φοιτητές ψυχικής υγείας που θέλουν στέρεη βάση στη φαινομενολογική σκέψη.',
    image: '/images/programs/fainomenologiki-psychologia-klinikes-praktikes.webp',
    imageAlt: 'Στοίβα βιβλίων με γυαλιά και ανοιχτό σημειωματάριο',
    outcomes: [
      'Κατανοείς τις έννοιες της προθετικότητας, της συνείδησης και του φαινομενικού εαυτού.',
      'Γνωρίζεις τη χουσερλιανή «εποχή» και τη μέθοδο της ενδοσκόπησης.',
      'Συνδέεις τη φαινομενολογία με την ψυχιατρική και την ψυχοθεραπεία.',
      'Αναγνωρίζεις τις κλινικές εφαρμογές της στον 20ό αιώνα.',
    ],
    modules: [
      { title: 'Ενότητα Ι: Προθετικότητα και συνείδηση', body: 'Ο φαινομενικός εαυτός.' },
      { title: 'Ενότητα ΙΙ: Ενδοσκόπηση και «εποχή»', body: 'Η χουσερλιανή φαινομενολογία.' },
      { title: 'Ενότητα ΙΙΙ: Φαινομενολογία, ψυχιατρική και ψυχοθεραπεία', body: 'Οι γέφυρες ανάμεσα στη φιλοσοφία και την κλινική πράξη.' },
      { title: 'Ενότητα IV: Κλινικές εφαρμογές στον 20ό αιώνα', body: 'Φαινομενολογία και κλινικές εφαρμογές. Συζήτηση και feedback.' },
    ],
    faq: [
      { q: 'Πώς δίνεται η βεβαίωση παρακολούθησης;', a: 'Με τη συμπλήρωση ερωτηματολογίου αξιολόγησης στο τέλος του σεμιναρίου.' },
    ],
    bookingUrl: site.prebook.service(1879),
    pending: ['Ακριβής ημερομηνία έναρξης (το Prebook γράφει μόνο «Νοέμβριος 2027»)'],
  },
  {
    slug: 'metagnosiakes-praktikes-diacheirisis-skepsis',
    title: 'Μεταγνωσιακές Πρακτικές Διαχείρισης της Σκέψης',
    headline: 'Όταν η σκέψη δεν σταματά: Μεταγνωσιακές πρακτικές διαχείρισης της σκέψης',
    eyebrow: 'Ομαδικό πρόγραμμα · Ανοιχτό σε όλους',
    pillars: ['seminars', 'personal'],
    type: 'program',
    mode: 'online-live',
    educator: 'georgia-tsouderou',
    hours: 15,
    schedule: 'Δίωρες εβδομαδιαίες συναντήσεις',
    groupSize: 'Έως 7 άτομα',
    price: 'request',
    lead: 'Μια μικρή online ομάδα, έως 7 ατόμων, για όσους νιώθουν ότι η ανησυχία «τρέχει» μόνη της. Δίωρες εβδομαδιαίες συναντήσεις, 15 ώρες συνολικά. Μαθαίνεις να αναγνωρίζεις τους μηχανισμούς της σκέψης που σε κουράζουν, και εξασκείσαι σε απλές τεχνικές για να απομακρύνεσαι από αυτές.',
    forWhom: 'Για όποιον/όποια θέλει να διαχειρίζεται καλύτερα την ανησυχία και τις αρνητικές σκέψεις.',
    image: '/images/placeholder/pillar-personal.webp',
    imageAlt: 'Γυναίκα γράφει σημειώσεις σε ήρεμο χώρο',
    outcomes: [
      'Αναγνωρίζεις πότε η σκέψη γίνεται μηρυκασμός.',
      'Εξασκείσαι στην αποδεσμευμένη προσοχή (detached mindfulness).',
      'Μαθαίνεις μια ρουτίνα εξάσκησης της προσοχής για το σπίτι.',
    ],
    note: 'Το πρόγραμμα έχει εκπαιδευτικό χαρακτήρα και δεν υποκαθιστά την ψυχοθεραπεία.',
    bookingUrl: site.prebook.service(1881),
    pending: ['Ημερομηνία έναρξης (δεν αναφέρεται στο Prebook)'],
  },

  // ── Online courses already live on the parent site's LMS (cards link out) ──
  {
    slug: 'mindset',
    title: 'Mindset: Δημιούργησε Επιτυχία και Ευτυχία',
    eyebrow: 'Online μάθημα',
    pillars: ['online', 'personal'],
    type: 'course',
    mode: 'online-self',
    price: 45,
    lessons: '4 μαθήματα',
    lead: 'Ένα online πρόγραμμα αυτοβελτίωσης σε 4 μαθήματα, για να δουλέψεις τον τρόπο που σκέφτεσαι για την επιτυχία και την ευτυχία.',
    image: '/images/placeholder/hero-online.webp',
    imageAlt: 'Online μάθημα σε φορητό υπολογιστή',
    externalUrl: 'https://metamorphosiscenter.gr/online-shop/mindset-dhmioyrghse-epityxia-kai-eytyxia-2/',
  },
  {
    slug: 'i-dynami-ton-lexeon',
    title: 'Η Δύναμη των Λέξεων',
    eyebrow: 'Online σεμινάριο',
    pillars: ['online'],
    type: 'course',
    mode: 'online-self',
    price: 50,
    lessons: '2 μαθήματα',
    lead: 'Ένα επιμορφωτικό σεμινάριο σε 2 μαθήματα για το πώς οι λέξεις που επιλέγουμε διαμορφώνουν τη σκέψη και τις σχέσεις μας.',
    image: '/images/placeholder/pillar-online.webp',
    imageAlt: 'Online μάθημα στο σπίτι',
    externalUrl: 'https://metamorphosiscenter.gr/online-shop/h-dinami-twn-lexewn/',
  },
  {
    slug: 'akadimia-goneon',
    title: 'Ακαδημία Γονέων: Ετήσιο Πρόγραμμα Γονεϊκότητας',
    eyebrow: 'Online πρόγραμμα',
    pillars: ['online', 'personal'],
    type: 'course',
    mode: 'online-self',
    price: 0,
    lessons: '1 μάθημα',
    lead: 'Ένα ετήσιο πρόγραμμα προσωπικής ανάπτυξης για γονείς που θέλουν να μεγαλώνουν τα παιδιά τους με επίγνωση.',
    image: '/images/placeholder/pillar-personal.webp',
    imageAlt: 'Γονέας σε στιγμή περισυλλογής',
    externalUrl: 'https://metamorphosiscenter.gr/online-shop/akadhmia-gonewn-ethsio-programma-goneikothtas/',
  },
  {
    slug: 'diafragmatiki-anapnoi',
    title: 'Τα πρώτα βήματα της Διαφραγματικής Αναπνοής',
    eyebrow: 'Δωρεάν online μάθημα',
    pillars: ['online', 'personal'],
    type: 'course',
    mode: 'online-self',
    price: 0,
    lessons: '1 μάθημα',
    lead: 'Ένα σύντομο ψυχοεκπαιδευτικό μάθημα για να μάθεις τη βασική τεχνική της διαφραγματικής αναπνοής.',
    image: '/images/placeholder/hero-online.webp',
    imageAlt: 'Online μάθημα',
    externalUrl: 'https://metamorphosiscenter.gr/online-shop/ta-prwta-bhmata-ths-diafragmatikhs-anapnohs/',
  },
  {
    slug: 'antimetopise-to-agchos',
    title: 'Αντιμετώπισε άμεσα το άγχος',
    eyebrow: 'Δωρεάν online μάθημα',
    pillars: ['online', 'personal'],
    type: 'course',
    mode: 'online-self',
    price: 0,
    lessons: '1 μάθημα',
    lead: 'Ψυχοεκπαιδευτικό μάθημα με πρακτικές τεχνικές για στιγμές έντονου άγχους.',
    image: '/images/placeholder/pillar-online.webp',
    imageAlt: 'Online μάθημα',
    externalUrl: 'https://metamorphosiscenter.gr/online-shop/antimetwpise-amesa-to-agxos/',
  },
  {
    slug: 'synantisi-me-to-sofo',
    title: 'Η συνάντηση με τον Σοφό: Καθοδηγούμενος Οραματισμός Αυτογνωσίας',
    eyebrow: 'Δωρεάν ηχητικός διαλογισμός',
    pillars: ['online', 'personal'],
    type: 'course',
    mode: 'online-self',
    price: 0,
    lessons: 'Ηχητικό',
    lead: 'Ένας καθοδηγούμενος οραματισμός αυτογνωσίας που ακούς όποτε χρειάζεσαι μια στιγμή εσωτερικής καθαρότητας.',
    image: '/images/placeholder/pillar-personal.webp',
    imageAlt: 'Στιγμή ηρεμίας',
    externalUrl: 'https://metamorphosiscenter.gr/online-shop/h-synanthsh-me-to-sofo-ka8odhgoymenh-fantasia-aytognwsias/',
  },
  {
    slug: 'poreia-prosopiki-anaptyxi',
    title: 'Πορεία προς την Προσωπική Ανάπτυξη και την Ψυχική Ευεξία',
    eyebrow: 'Δωρεάν online μάθημα',
    pillars: ['online', 'personal'],
    type: 'course',
    mode: 'online-self',
    price: 0,
    lessons: '1 μάθημα',
    lead: 'Μια εισαγωγή στις βασικές έννοιες της προσωπικής ανάπτυξης και της ψυχικής ευεξίας.',
    image: '/images/placeholder/hero-online.webp',
    imageAlt: 'Online μάθημα',
    externalUrl: 'https://metamorphosiscenter.gr/online-shop/poreia-pros-tin-prosopiki-anaptyxi-kai-tin-psychiki-eyexia/',
  },
];

/** Programs that have their own page on this site. */
// ── Personal-growth & skills services imported from Prebook (npm run import:prebook) ──

interface PrebookService {
  id: number;
  slug: string;
  title: string;
  educator: string | null;
  pillars: string[];
  kind: 'cycle' | 'session';
  sessions: number;
  minutes: number;
  mode: ProgramMode | null;
  price: number | 'request';
  payment: string[];
  lead: string;
  blocks: AboutBlock[];
  image: string | null;
}

const fallbackImage: Record<string, string> = {
  professional: '/images/placeholder/pillar-professional.webp',
  online: '/images/placeholder/pillar-online.webp',
  personal: '/images/placeholder/pillar-personal.webp',
};

const servicePrograms: Program[] = (prebookServices as PrebookService[]).map((s) => {
  const cycle = s.kind === 'cycle';
  const length = cycle ? `${s.sessions} συνεδρίες × ${s.minutes} λεπτά` : `${s.minutes} λεπτά`;
  return {
    slug: s.slug,
    title: s.title,
    eyebrow: cycle ? `Κύκλος ${s.sessions} συνεδριών` : 'Ατομική συνεδρία',
    pillars: s.pillars as PillarId[],
    type: s.kind,
    mode: s.mode,
    educator: s.educator ?? undefined,
    onDemand: true,
    hoursNote: length,
    lessons: cycle ? `${s.sessions} × ${s.minutes}′` : `${s.minutes}′`,
    price: s.price,
    payment: s.payment.includes('online') ? 'online' : s.payment.includes('in_person') ? 'in-person' : 'package',
    lead: s.lead,
    about: s.blocks,
    image: s.image ?? fallbackImage[s.pillars[0]] ?? fallbackImage.personal,
    imageAlt: '',
    note: 'Οι συναντήσεις κλείνονται με ραντεβού. Έχουν συμβουλευτικό και εκπαιδευτικό χαρακτήρα και δεν υποκαθιστούν την ιατρική ή ψυχιατρική φροντίδα.',
    bookingUrl: site.prebook.service(s.id),
  };
});

/** Courses and seminars first, then appointment-based services, then the parent site's LMS courses. */
export const programs: Program[] = [
  ...curated.filter((x) => !x.externalUrl),
  ...servicePrograms,
  ...curated.filter((x) => x.externalUrl),
];

export const ownPrograms = programs.filter((p) => !p.externalUrl);

export const programHref = (p: Program) => p.externalUrl ?? `/programmata/${p.slug}/`;

/** Dated programs whose last day has not passed, soonest first. */
export function upcomingPrograms(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  return programs
    .filter((p) => p.startDate && (p.endDate ?? p.startDate) >= today)
    .sort((a, b) => a.startDate!.localeCompare(b.startDate!));
}

export const programsByEducator = (slug: string) => programs.filter((p) => p.educator === slug);
