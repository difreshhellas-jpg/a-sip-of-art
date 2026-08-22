export type Lang = 'en' | 'el'

const en = {
  'skip.galleries': 'Skip to the galleries',
  'intro.enter': 'Enter the museum →',
  'intro.skip': 'Skip intro',
  'hero.subtitle': 'Every drink is a masterpiece.',

  'cta.dali': "Enter Dalí's Dream",
  'cta.teacasso': 'Discover Teacasso',
  'cta.michaelangelo': 'Enter Michaelangelo',

  'room.opening': 'Opening',
  'room.about': 'About',
  'room.process': 'Process',
  'room.contact': 'Contact',

  'dali.movement': 'Surrealism',
  'dali.tagline': 'Savor The Moment',
  'dali.comingSoon': 'Coming Soon',
  'teacasso.eyebrow': 'Cubism · Brutalist Museum',
  'teacasso.tagline':
    'A museum of a dystopian future — where Neoclassical order meets Brutalist reality. This is not just tea. This is the art of inspiration.',
  'teacasso.summer.eyebrow': 'Summer Collection',
  'teacasso.summer.title': 'The Iced Tea Collection',
  'teacasso.summer.lead':
    'Four cold pours built for the heat — bright, chilled, and gone before you know it. Straight from the shatter of the gallery into a glass full of ice.',
  'michael.movement': 'Renaissance',
  'michael.tagline': 'Timeless. Sculptural. Luxurious.',

  'catalog.see': 'See full catalog',
  'temp.hot': 'Hot',
  'temp.cold': 'Cold',

  'about.eyebrow': 'The Muses',
  'about.title': 'Three hands, one gallery.',
  'about.lead.main':
    'Every cup begins as a figure in the museum — a dreamer, a fragmentist, a sculptor. Each dissolves into the medium it was made for. ',
  'about.lead.em': 'Art is you. It is felt.',
  'about.muse.dali.name': 'The Dreamer',
  'about.muse.dali.line': 'Surrealism dissolves the clock so the moment can last.',
  'about.muse.teacasso.name': 'The Fragmentist',
  'about.muse.teacasso.line': 'Cubism breaks the face apart to show every angle at once.',
  'about.muse.michaelangelo.name': 'The Sculptor',
  'about.muse.michaelangelo.line': 'The Renaissance carves the divine out of marble and molten gold.',
  'about.logos.lead': 'Three rooms. One museum.',

  'process.eyebrow': 'From raw material to masterpiece',
  'process.title': 'The Process',
  'process.ingredients.label': 'Ingredients',
  'process.ingredients.note': 'Sourced whole — beans, leaves, cocoa — chosen for character, not yield.',
  'process.roasting.label': 'Roasting',
  'process.roasting.note': 'Heat coaxes out the aromatics. Minutes here decide everything downstream.',
  'process.brewing.label': 'Brewing',
  'process.brewing.note': 'Water, time, temperature — the alchemy that turns raw material into a drink.',
  'process.packaging.label': 'Packaging',
  'process.packaging.note': 'Sealed to hold the moment, dressed in each sub-brand’s own hand.',
  'process.artwork.label': 'Artwork',
  'process.artwork.note': 'The label becomes a canvas — surreal, cubist, or carved from marble.',
  'process.masterpiece.label': 'Masterpiece',
  'process.masterpiece.note': 'It reaches you as what it always was: a sip of art.',

  'footer.motto': 'A living museum of coffee, tea & chocolate.',
  'footer.newsletter.label': 'Join the museum mailing list',
  'footer.subscribe': 'Subscribe',
  'footer.sending': 'Sending…',
  'footer.error.empty': 'Please enter your email address.',
  'footer.error.invalid': 'That doesn’t look like a valid email — check for typos.',
  'footer.success': 'Thank you — you’re on the list. Watch for your first exhibition.',
  'footer.col.visit': 'Visit',
  'footer.col.follow': 'Follow',
  'footer.col.wings': 'The Wings',
  'footer.wings.dali': "Dalí's Coffee — Surrealism",
  'footer.wings.teacasso': 'Teacasso — Cubism',
  'footer.wings.michaelangelo': 'Michaelangelo — Renaissance',
  'footer.copyright.suffix': 'Every drink is a masterpiece.',

  'lang.switch': 'ΕΛ',
  'lang.aria': 'Switch language to Greek',
}

export type DictKey = keyof typeof en

const elStrings: Record<DictKey, string> = {
  'skip.galleries': 'Μετάβαση στις αίθουσες',
  'intro.enter': 'Είσοδος στο μουσείο →',
  'intro.skip': 'Παράλειψη εισαγωγής',
  'hero.subtitle': 'Κάθε ρόφημα είναι ένα αριστούργημα.',

  'cta.dali': 'Μπες στο όνειρο του Νταλί',
  'cta.teacasso': 'Ανακάλυψε το Teacasso',
  'cta.michaelangelo': 'Μπες στο Michaelangelo',

  'room.opening': 'Είσοδος',
  'room.about': 'Σχετικά',
  'room.process': 'Διαδικασία',
  'room.contact': 'Επικοινωνία',

  'dali.movement': 'Σουρεαλισμός',
  'dali.tagline': 'Απόλαυσε τη στιγμή',
  'dali.comingSoon': 'Έρχεται Σύντομα',
  'teacasso.eyebrow': 'Κυβισμός · Μπρουταλιστικό Μουσείο',
  'teacasso.tagline':
    'Ένα μουσείο ενός δυστοπικού μέλλοντος — όπου η νεοκλασική τάξη συναντά τη μπρουταλιστική πραγματικότητα. Αυτό δεν είναι απλώς τσάι. Είναι η τέχνη της έμπνευσης.',
  'teacasso.summer.eyebrow': 'Καλοκαιρινή Συλλογή',
  'teacasso.summer.title': 'Η Συλλογή Παγωμένου Τσαγιού',
  'teacasso.summer.lead':
    'Τέσσερα κρύα ροφήματα φτιαγμένα για τη ζέστη — φωτεινά, παγωμένα, και χάνονται πριν το καταλάβεις. Κατευθείαν από τα θραύσματα της γκαλερί σε ένα ποτήρι γεμάτο πάγο.',
  'michael.movement': 'Αναγέννηση',
  'michael.tagline': 'Διαχρονικό. Γλυπτικό. Πολυτελές.',

  'catalog.see': 'Δες όλο τον κατάλογο',
  'temp.hot': 'Ζεστό',
  'temp.cold': 'Κρύο',

  'about.eyebrow': 'Οι Μούσες',
  'about.title': 'Τρία χέρια, μία γκαλερί.',
  'about.lead.main':
    'Κάθε φλιτζάνι ξεκινά ως μια μορφή μέσα στο μουσείο — ένας ονειροπόλος, ένας θραυσματοποιός, ένας γλύπτης. Καθένας διαλύεται στο υλικό για το οποίο πλάστηκε. ',
  'about.lead.em': 'Η τέχνη είσαι εσύ. Τη νιώθεις.',
  'about.muse.dali.name': 'Ο Ονειροπόλος',
  'about.muse.dali.line': 'Ο σουρεαλισμός λιώνει το ρολόι για να κρατήσει η στιγμή.',
  'about.muse.teacasso.name': 'Ο Θραυσματοποιός',
  'about.muse.teacasso.line': 'Ο κυβισμός σπάει το πρόσωπο για να δείξει κάθε γωνία μαζί.',
  'about.muse.michaelangelo.name': 'Ο Γλύπτης',
  'about.muse.michaelangelo.line': 'Η Αναγέννηση σμιλεύει το θεϊκό από μάρμαρο και λιωμένο χρυσό.',
  'about.logos.lead': 'Τρεις αίθουσες. Ένα μουσείο.',

  'process.eyebrow': 'Από την πρώτη ύλη στο αριστούργημα',
  'process.title': 'Η Διαδικασία',
  'process.ingredients.label': 'Πρώτες Ύλες',
  'process.ingredients.note':
    'Επιλεγμένες ολόκληρες — κόκκοι, φύλλα, κακάο — για τον χαρακτήρα τους, όχι για την απόδοση.',
  'process.roasting.label': 'Καβούρδισμα',
  'process.roasting.note': 'Η θερμότητα βγάζει τα αρώματα. Τα λεπτά εδώ κρίνουν όλα τα υπόλοιπα.',
  'process.brewing.label': 'Παρασκευή',
  'process.brewing.note': 'Νερό, χρόνος, θερμοκρασία — η αλχημεία που μετατρέπει την πρώτη ύλη σε ρόφημα.',
  'process.packaging.label': 'Συσκευασία',
  'process.packaging.note': 'Σφραγισμένο για να κρατήσει τη στιγμή, ντυμένο με το ύφος κάθε υπο-brand.',
  'process.artwork.label': 'Έργο Τέχνης',
  'process.artwork.note': 'Η ετικέτα γίνεται καμβάς — σουρεαλιστικός, κυβιστικός ή σμιλεμένος σε μάρμαρο.',
  'process.masterpiece.label': 'Αριστούργημα',
  'process.masterpiece.note': 'Φτάνει σε εσένα ως αυτό που πάντα ήταν: μια γουλιά τέχνης.',

  'footer.motto': 'Ένα ζωντανό μουσείο καφέ, τσαγιού & σοκολάτας.',
  'footer.newsletter.label': 'Εγγραφή στη λίστα του μουσείου',
  'footer.subscribe': 'Εγγραφή',
  'footer.sending': 'Αποστολή…',
  'footer.error.empty': 'Συμπλήρωσε το email σου.',
  'footer.error.invalid': 'Αυτό δεν μοιάζει με έγκυρο email — έλεγξε για τυπογραφικά.',
  'footer.success': 'Ευχαριστούμε — είσαι στη λίστα. Περίμενε την πρώτη σου έκθεση.',
  'footer.col.visit': 'Επισκεφθείτε',
  'footer.col.follow': 'Ακολουθήστε',
  'footer.col.wings': 'Οι Πτέρυγες',
  'footer.wings.dali': "Dalí's Coffee — Σουρεαλισμός",
  'footer.wings.teacasso': 'Teacasso — Κυβισμός',
  'footer.wings.michaelangelo': 'Michaelangelo — Αναγέννηση',
  'footer.copyright.suffix': 'Κάθε ρόφημα είναι ένα αριστούργημα.',

  'lang.switch': 'EN',
  'lang.aria': 'Αλλαγή γλώσσας στα Αγγλικά',
}

// Product descriptions in Greek, keyed by product id (English lives in content.ts).
const elProducts: Record<string, string> = {
  memory:
    'Ένα στρογγυλό, σοκολατένιο espresso blend φτιαγμένο για τη γουλιά που θα θυμάσαι — βαθύ, ζεστό, χωρίς βιασύνη.',
  reflection:
    'Πλούσιος ντεκαφεϊνέ που δεν σε βάζει σε συμβιβασμό — όλη η τελετή, χωρίς τις συνέπειες στις 2 τα ξημερώματα.',
  enigma:
    'Ένας πιο φωτεινός καφές φίλτρου με εσπεριδοειδές φινάλε, καβουρδισμένος για να μένει ενδιαφέρων φλιτζάνι με το φλιτζάνι.',
  'greek-coffee':
    'Αλεσμένος λεπτά και βρασμένος με τον παραδοσιακό τρόπο — ένα μικρό, δυνατό φλιτζάνι με αληθινές αιγαιοπελαγίτικες ρίζες.',
  metamorfosis:
    'Στιγμιαίος καφές που πραγματικά έχει γεύση φρεσκοαλεσμένου — απόδειξη ότι το στιγμιαίο δεν σημαίνει κατώτερο.',

  peach: 'Ένα κρύο ρόφημα με ώριμη γλύκα ροδάκινου — καθαρό, φωτεινό και ατελείωτα ξαναγεμιζόμενο.',
  lemon: 'Έντονο εσπεριδοειδές πάνω σε κρύο τσάι, ισορροπημένο για να δροσίζει αντί να ξινίζει. Καλοκαίρι σε ένα ποτήρι.',
  mint: 'Δροσερό, πράσινο και διακριτικά τονωτικό — το reset του ουρανίσκου ανάμεσα σε όλα τα άλλα.',
  wildberries:
    'Βαθύ χρώμα από φρούτα του δάσους πάνω σε πάγο — βατόμουρο και άγρια φράουλα, ξινά στην άκρη και γλυκά στο κέντρο.',
  'angels-kiss':
    'Μήλο και ιβίσκος με σταγόνες μαρέγκας, σταφίδες, πορτοκάλι, τριαντάφυλλο και ζεστά μπαχαρικά — κάρδαμο, γαρύφαλλο, κανέλα.',
  'strong-cranberry':
    'Ξινό cranberry με μήλο, σταφίδες και ιβίσκο για ένα βαθύ, ρουμπινί φλιτζάνι με χαρακτήρα.',
  '9-treasures':
    'Πράσινο, σπάνιο κίτρινο, oolong και λευκό τσάι μαζί με φράουλα, ανανά και άνθη ηλίανθου — εννιά πράγματα σε ήρεμη ισορροπία.',
  mediterraneo:
    'Τσάι του βουνού με πορτοκάλι, lemongrass, τσουκνίδα, lime, άνθη χαμομηλιού και καλέντουλα — μια πλαγιά βουνού σε φλιτζάνι.',
  'oh-my-gold':
    'Μαύρο τσάι και Pu’Erh με ξύσματα σοκολάτας σε βρώσιμο χρυσό, φράουλα και ηλίανθο — απολαυστικό χωρίς να γίνεται επιδόρπιο.',
  'rooibos-mango-papaya':
    'Rooibos χωρίς καφεΐνη με μάνγκο, παπάγια, ανανά, βατόμουρο, σταφίδες και ροδοπέταλα — τροπικό και απαλό.',
  'chamo-milo':
    'Μια απαλή αφεψηματική σύνθεση χαμομηλιού, μήλου και κανέλας — το φλιτζάνι που φτιάχνεις όταν η μέρα τελειώνει.',
  'matcha-ice-cream':
    'Πράσινο τσάι και matcha με μήλο, χουρμά, τσιπς καρύδας, αμύγδαλο και ποπ κορν φαγόπυρου — παιχνιδιάρικο, ψημένο, λίγο απόκοσμο.',

  'cold-classic': 'Η αυθεντική σοκολάτα ροφήματος, κρύα — βαθύ κακάο πάνω σε πάγο, βελούδινο και ήρεμο.',
  'cold-white': 'Κρύα λευκή σοκολάτα με κρεμώδες, βανιλάτο φινάλε — επιδόρπιο που πίνεται.',
  'cold-strawberry': 'Δροσερή σοκολάτα με ώριμη φράουλα — φωτεινή, στρογγυλή και διακριτικά απολαυστική.',
  'cold-white-mango':
    'Λευκή σοκολάτα συναντά τροπικό μάνγκο πάνω σε πάγο — ένα κρύο φλιτζάνι με ηλιόλουστη πινελιά.',
  'hot-classic': 'Πηχτή, λιωμένη και ειλικρινής — η ζεστή σοκολάτα με την οποία μετριούνται όλες οι άλλες.',
  'hot-white-butter': 'Ζεστή λευκή σοκολάτα, βουτυρένια και πλούσια — το πιο απολαυστικό φλιτζάνι.',
  'hot-hazelnut':
    'Καβουρδισμένο φουντούκι μέσα σε ζεστή σοκολάτα — ζεστό, ξηρόκαρπο και ατελείωτα παρηγορητικό.',
  'hot-caramel-salt':
    'Λιωμένη καραμέλα και μια ιδέα ροζ αλάτι πάνω σε βαθύ κακάο — γλυκό κρατημένο τέλεια σε ισορροπία.',
  'hot-bueno':
    'Φουντούκι και τραγανές νότες γκοφρέτας σε μια ζεστή σοκολάτα που θυμίζει το αγαπημένο σου γλυκό, σερβιρισμένο.',
  'hot-strawberry': 'Ζεστή σοκολάτα φωτισμένη με φράουλα — άνετη και φρουτώδης μαζί.',
}

export const dict = {
  en: { ...en, products: {} as Record<string, string> },
  el: { ...elStrings, products: elProducts },
}
