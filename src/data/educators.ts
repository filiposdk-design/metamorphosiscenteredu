export interface Educator {
  slug: string;
  name: string;
  initials: string;
  /** One-line credential summary used on cards. */
  credential: string;
  /** First name with article, accusative («τη Γεωργία») and genitive («της Γεωργίας»). */
  nameAcc: string;
  nameGen: string;
  /** «Εκπαιδεύτρια» / «Εκπαιδευτής» */
  label: string;
  /** Short role label under the name on profile pages. */
  role: string;
  bio: string[];
  specialties: string[];
  location: string;
  website?: { label: string; url: string };
  /** Shown in the home page educators section. */
  featured: boolean;
  /** Bio drafted from public profile text; needs the educator's own approval. */
  bioPending: boolean;
  photo?: string;
}

export const educators: Educator[] = [
  {
    slug: 'vivian-magalia',
    photo: '/images/educators/vivian-magalia.webp',
    nameAcc: 'τη Vivian',
    nameGen: 'της Vivian',
    label: 'Εκπαιδεύτρια',
    name: 'Vivian Magalia',
    initials: 'VM',
    credential: 'Ιδρύτρια · Σύμβουλος Ψυχικής Υγείας, Κλινική Υπνοθεραπεύτρια, NLP Master Practitioner, Εκπαιδεύτρια Ενηλίκων',
    role: 'Ιδρύτρια του Metamorphosis Center · Metamorphosis Mentor',
    bio: [
      'Η Vivian Magalia είναι Σύμβουλος Ψυχικής Υγείας και Προσωπικής Ανάπτυξης, Κλινική Υπνοθεραπεύτρια, CBT Ψυχοθεραπεύτρια, NLP Master Practitioner, Life & Executive Coach και Εκπαιδεύτρια Ενηλίκων.',
      'Ίδρυσε το Metamorphosis Center στην Κοζάνη, ένα κέντρο ψυχικής υγείας, προσωπικής ανάπτυξης και ολιστικής ευεξίας που προσφέρει υπηρεσίες δια ζώσης και online σε όλη την Ελλάδα. Είναι η συγγραφέας του e-book «Όλα όσα ΕΜ(Π)ΑΘΑ».',
    ],
    specialties: ['Κλινική υπνοθεραπεία', 'NLP', 'Life & Executive Coaching', 'Εκπαίδευση ενηλίκων', 'Προσωπική ανάπτυξη'],
    location: 'Κοζάνη',
    featured: true,
    bioPending: true,
  },
  {
    slug: 'dimitris-tachmatzidis',
    photo: '/images/educators/dimitris-tachmatzidis.webp',
    nameAcc: 'τον Δημήτρη',
    nameGen: 'του Δημήτρη',
    label: 'Εκπαιδευτής',
    name: 'Δρ. Δημήτρης Ταχματζίδης',
    initials: 'ΔΤ',
    credential: 'Ε.ΔΙ.Π. Τμήματος Ψυχολογίας, Πανεπιστήμιο Δυτικής Μακεδονίας',
    role: 'Εκπαιδευτική Ψυχολογία · Ψυχοθεραπεία',
    bio: [
      'Ο Δρ. Δημήτρης Ταχματζίδης είναι μέλος Ε.ΔΙ.Π. στο Τμήμα Ψυχολογίας της Σχολής Κοινωνικών και Ανθρωπιστικών Σπουδών του Πανεπιστημίου Δυτικής Μακεδονίας και μέλος Σ.Ε.Π. του Πανεπιστημίου Νεάπολης Πάφου.',
      'Είναι συνεργάτης του Ινστιτούτου Ψυχοθεραπείας και Προσωπικής Ανάπτυξης (Ι.ΨΥ.Π.Α.) και εργάζεται με ατομική ψυχοθεραπεία, συμβουλευτική ζεύγους, πένθος και ψυχοθεραπευτικές ομάδες.',
    ],
    specialties: ['Εκπαιδευτική ψυχολογία', 'Ψυχοθεραπευτικές ομάδες', 'Πένθος & απώλεια', 'Παιδί & έφηβος'],
    location: 'Βέροια',
    featured: true,
    bioPending: true,
  },
  {
    slug: 'georgia-tsouderou',
    photo: '/images/educators/georgia-tsouderou.webp',
    nameAcc: 'τη Γεωργία',
    nameGen: 'της Γεωργίας',
    label: 'Εκπαιδεύτρια',
    name: 'Γεωργία Τσουδερού',
    initials: 'ΓΤ',
    credential: 'Σύμβουλος Ψυχικής Υγείας · Ερευνήτρια, Πανεπιστήμιο Ιωαννίνων · Εκπαιδεύτρια Μεταγνωσιακής Θεραπείας',
    role: 'Σύμβουλος Ψυχικής Υγείας · Ερευνήτρια · Εκπαιδεύτρια Μεταγνωσιακής Θεραπείας',
    bio: [
      'Η Γεωργία Τσουδερού είναι Dip. Σύμβουλος Ψυχικής Υγείας και ερευνήτρια στο Πανεπιστήμιο Ιωαννίνων, με ερευνητική υποτροφία ΕΛΚΕ (2024–2025) στη διεπιστημονική συνεργασία των Τμημάτων Ψυχολογίας και Φιλοσοφίας.',
      'Εκπαιδεύει επαγγελματίες ψυχικής υγείας στη μεταγνωσιακή θεραπεία και διδάσκει φαινομενολογική ψυχολογία με έμφαση στην κλινική εφαρμογή.',
    ],
    specialties: ['Μεταγνωσιακή θεραπεία', 'Φαινομενολογία', 'Ποιοτική έρευνα', 'Ώριμη ηλικία 55+'],
    location: 'Αθήνα',
    website: { label: 'deanimahealth.eu', url: 'https://deanimahealth.eu/' },
    featured: true,
    bioPending: true,
  },
  {
    slug: 'dora-kakaitsa',
    photo: '/images/educators/dora-kakaitsa.webp',
    nameAcc: 'τη Δώρα',
    nameGen: 'της Δώρας',
    label: 'Εκπαιδεύτρια',
    name: 'Δώρα Κακαΐτσα',
    initials: 'ΔΚ',
    credential: 'Ψυχολόγος · Συνθετική Συμβουλευτική · MSc Εγκληματολογίας',
    role: 'Ψυχολόγος · Συνθετική Συμβουλευτική',
    bio: [
      'Η Δώρα Κακαΐτσα είναι ψυχολόγος με εξειδίκευση στη Συνθετική Συμβουλευτική και μεταπτυχιακό τίτλο στην Εγκληματολογία.',
      'Υποστηρίζει ενήλικες, ομάδες και γονείς σε προσωπικές, οικογενειακές και επαγγελματικές προκλήσεις, με εμπειρία στην ψυχοεκπαίδευση και στη συνεργασία με σχολεία.',
    ],
    specialties: ['Συμβουλευτική γονέων', 'Burnout', 'Ψυχοεκπαίδευση', 'Συνεργασία με σχολεία'],
    location: 'Αθήνα',
    featured: true,
    bioPending: true,
  },
  {
    slug: 'panagiota-kandila',
    photo: '/images/educators/panagiota-kandila.webp',
    nameAcc: 'την Παναγιώτα',
    nameGen: 'της Παναγιώτας',
    label: 'Εκπαιδεύτρια',
    name: 'Παναγιώτα Κανδήλα',
    initials: 'ΠΚ',
    credential: 'Ψυχολόγος · Μεταπτυχιακές σπουδές στη Γνωσιακή-Συμπεριφορική Θεραπεία (σε εξέλιξη)',
    role: 'Ψυχολόγος',
    bio: [
      'Η Παναγιώτα Κανδήλα είναι ψυχολόγος, απόφοιτη του Guglielmo Marconi University, και ολοκληρώνει τις μεταπτυχιακές της σπουδές στη Γνωσιακή-Συμπεριφορική Θεραπεία (CBT) στο University of Essex.',
    ],
    specialties: ['Γνωσιακή-Συμπεριφορική Θεραπεία', 'LGBTQIA+ inclusive therapy'],
    location: 'Κοζάνη',
    featured: false,
    bioPending: true,
  },
  {
    slug: 'sevi-georgiadou',
    photo: '/images/educators/sevi-georgiadou.webp',
    nameAcc: 'τη Σέβη',
    nameGen: 'της Σέβης',
    label: 'Εκπαιδεύτρια',
    name: 'Σέβη Γεωργιάδου',
    initials: 'ΣΓ',
    credential: 'Κοινωνική Λειτουργός · Σύμβουλος Εξαρτήσεων · Συντονίστρια βιωματικών ομάδων',
    role: 'Κοινωνική Λειτουργός · Σύμβουλος Εξαρτήσεων',
    bio: [
      'Η Σέβη Γεωργιάδου είναι κοινωνική λειτουργός και εργάζεται στο πεδίο της θεραπείας των εξαρτήσεων.',
      'Η κύρια ενασχόλησή της είναι η συμβουλευτική και ο συντονισμός βιωματικών ομάδων παιδιών, εφήβων και ενηλίκων.',
    ],
    specialties: ['Εξαρτήσεις', 'Βιωματικές ομάδες', 'Συμβουλευτική γονέων'],
    location: 'Βέροια',
    featured: false,
    bioPending: true,
  },
  {
    slug: 'anna-baraka',
    photo: '/images/educators/anna-baraka.webp',
    nameAcc: 'την Άννα',
    nameGen: 'της Άννας',
    label: 'Εκπαιδεύτρια',
    name: 'Anna Baraka',
    initials: 'AB',
    credential: 'Ψυχολόγος · Μεταπτυχιακές σπουδές στην Παιδοψυχολογία (σε εξέλιξη)',
    role: 'Ψυχολόγος',
    bio: [
      'Η Άννα Μπαράκα είναι απόφοιτη Ψυχολογίας και συνεχίζει τις σπουδές της στην Παιδοψυχολογία σε μεταπτυχιακό επίπεδο. Έχει παρακολουθήσει σεμινάρια Εγκληματολογίας και προσφέρει online προγράμματα προσωπικής ανάπτυξης.',
    ],
    specialties: ['Παιδοψυχολογία', 'Online προγράμματα ανάπτυξης'],
    location: 'Αθήνα · Online',
    featured: false,
    bioPending: true,
  },
];

export const educatorBySlug = (slug: string) => educators.find((e) => e.slug === slug);
