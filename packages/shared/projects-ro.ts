import type { Project } from './projects.js';

// The projects in Romanian: each one's title, summary and step titles, keyed
// `<language>/<slug>`, the steps by their id. Its text, tests and reference
// solution sit in the ro/ folder beside the English ones
// (packages/content/projects/<language>/ro/), and a project without an entry
// here stays English in both languages. Names a programmer uses as they are
// stay in English (commands, keywords, file formats).
// The languages a project can be shown in
export type ProjectLang = 'en' | 'ro';

interface ProjectRo {
  title: string;
  summary: string;
  steps: Record<string, string>;
}

export const PROJECTS_RO: Record<string, ProjectRo> = {
  'python/league-table': {
    title: 'Clasamentul ligii',
    summary:
      'Citește rezultatele unui sezon de fotbal și afișează clasamentul: echipele de la cea mai bună la cea mai slabă, cu punctele, golurile și ultimele rezultate.',
    steps: {
      read: 'Citește toate rândurile',
      'bad-lines': 'Sari peste rândurile greșite',
      numbers: 'Numără pentru fiecare echipă',
      order: 'Ordonează echipele',
      table: 'Afișează clasamentul',
      form: 'Adaugă coloana Forma',
      records: 'Cifrele sezonului',
    },
  },
  'python/library-desk': {
    title: 'Ghișeul bibliotecii',
    summary:
      'Programul de la ghișeul unei biblioteci mici: lista cărților, împrumuturi, returnări cu taxe de întârziere și un raport la final de zi.',
    steps: {
      catalog: 'Încarcă catalogul',
      list: 'Afișează cărțile',
      find: 'Caută în catalog',
      borrow: 'Împrumută o carte',
      return: 'Returnează o carte',
      fees: 'Taxe de întârziere',
      member: 'Fișa membrului',
      report: 'Raportul de la final de zi',
      'bad-input': 'Date greșite',
    },
  },
  'python/text-adventure': {
    title: 'Aventură în mod text',
    summary:
      'Un motor pentru jocuri de aventură în mod text, care citește orice lume din datele de intrare: camere, ieșiri, obiecte, drumuri încuiate, camere întunecate și o țintă de atins.',
    steps: {
      world: 'Citește lumea',
      look: 'Privește în jur',
      go: 'Plimbă-te',
      items: 'Ia lucruri',
      locks: 'Drumuri încuiate',
      dark: 'Camere întunecate',
      win: 'Câștigă jocul',
    },
  },
  'python/month-calendar': {
    title: 'Calendarul lunii',
    summary:
      'Afișează un calendar de perete pentru orice luni, calculând singur anii bisecți și zilele săptămânii, cu zile de naștere, sărbători și zile lucrătoare.',
    steps: {
      input: 'Ce trebuie afișat',
      length: 'Cât de lungă e o lună',
      weekday: 'Ce zi e pe 1',
      grid: 'Luna de pe perete',
      months: 'Mai multe luni',
      events: 'Zile de naștere și sărbători',
      working: 'Zile lucrătoare',
    },
  },
  'python/wordle-referee': {
    title: 'Arbitrul jocului de cuvinte',
    summary:
      'Arbitrează un joc în care se ghicește un cuvânt de cinci litere: marchează fiecare încercare cu verde, galben sau gri, cu literele repetate tratate corect, și ține scorul.',
    steps: {
      read: 'Cuvintele și jocurile',
      marks: 'Marchează o încercare',
      repeats: 'Litere care se repetă',
      game: 'Un joc',
      'not-words': 'Încercări care nu se pun',
      absent: 'Litere de uitat',
      score: 'Scorul',
    },
  },
  'python/bank-statement': {
    title: 'Extrasul de cont',
    summary:
      'Pune fiecare plată dintr-un fișier al băncii într-un grup după regulile tale, apoi arată unde s-au dus banii, lună de lună, și care plăți vin în fiecare lună.',
    steps: {
      read: 'Citește regulile și extrasul',
      commas: 'Virgule în descriere',
      rules: 'Pune-o pe fiecare într-o categorie',
      categories: 'Unde s-au dus banii',
      months: 'Lună de lună',
      biggest: 'Cele mai mari cheltuieli',
      subscriptions: 'Abonamente',
    },
  },
  'python/forest-fire': {
    title: 'Incendiu de pădure',
    summary:
      'Arată pas cu pas cum trece un incendiu printr-o hartă a pădurii, cu toate căsuțele schimbându-se în același timp, cu vântul care împinge focul și apa care îl oprește.',
    steps: {
      map: 'Harta',
      step: 'Un pas',
      steps: 'Pas după pas',
      wind: 'Vântul',
      water: 'Apa',
      report: 'Raportul',
    },
  },
  'python/markdown-html': {
    title: 'Din Markdown în HTML',
    summary:
      'Transformă în HTML buletinul unui club, scris ca text simplu cu câteva semne: paragrafe, titluri, text îngroșat, linkuri, liste și blocuri de cod.',
    steps: {
      paragraphs: 'Paragrafe',
      headings: 'Titluri',
      inline: 'Îngroșat, cursiv și linkuri',
      lists: 'Liste',
      escape: 'Caractere sigure',
      code: 'Cod',
    },
  },
  'python/mini-spreadsheet': {
    title: 'Mini tabel de calcul',
    summary:
      'Un mic tabel de calcul ca Excel: celule cu numere, text și formule care folosesc alte celule, zone, erori și formule care se învârt în cerc.',
    steps: {
      table: 'Celulele și tabelul',
      arithmetic: 'Calcule',
      references: 'Celule care folosesc celule',
      ranges: 'Zone',
      errors: 'Când ceva nu e în regulă',
      cycles: 'În cerc',
    },
  },
  'python/sudoku': {
    title: 'Ajutor la sudoku',
    summary:
      'Un ajutor pentru sudoku-ul de duminică: arată careul, găsește greșelile, completează căsuțele sigure și rezolvă restul încercând cifre și luându-le înapoi.',
    steps: {
      grid: 'Citește și arată careul',
      mistakes: 'Găsește greșelile',
      candidates: 'Ce ar putea merge aici',
      sure: 'Căsuțele sigure',
      backtracking: 'Încearcă și ia înapoi',
      impossible: 'Fără soluție',
    },
  },
  'c/calculator': {
    title: 'Calculatorul magazinului',
    summary:
      'Un calculator care ia tot calculul deodată, cu paranteze, socotit cum fac cele adevărate, cu două stive, cu erori și variabile.',
    steps: {
      numbers: 'Numerele și răspunsul',
      stacks: 'Două stive',
      brackets: 'Paranteze',
      negative: 'Numere negative',
      errors: 'Greșeli',
      variables: 'Ține minte',
    },
  },
  'c/hexdump': {
    title: 'Hex dump',
    summary:
      'Vezi fiecare octet al unui fișier care arată bine, dar nu e: un hex dump cu poziții, octeții ca text, rândurile la fel scrise o singură dată și ce conține fișierul.',
    steps: {
      read: 'Citește fiecare octet',
      hex: 'Octeții în hexazecimal',
      offsets: 'Unde începe fiecare rând',
      text: 'Mai ușor de citit',
      repeats: 'Același rând din nou',
      summary: 'Ce e în fișier',
    },
  },
  'c/key-value-store': {
    title: 'Depozit de chei și valori',
    summary:
      'Stocul unui magazin salvat pe disc: un fișier binar cu locuri de aceeași mărime, un hash care sare direct la o cheie, chei care vor același loc și ștergerea.',
    steps: {
      file: 'Un fișier de locuri',
      slots: 'Sari la un loc',
      hash: 'În ce loc intră o cheie',
      'set-get': 'Pune și citește',
      delete: 'Șterge fără să rupi lanțul',
      dump: 'Vezi înăuntru',
    },
  },
  'c/parallel-counter': {
    title: 'Numărătoare în paralel',
    summary:
      'Numără cuvintele din arhiva unui ziar cu mai multe procese deodată: câte un proces copil pentru fiecare bucată, cifrele trimise înapoi prin pipe-uri și adunate.',
    steps: {
      job: 'Sarcina',
      count: 'Numără o bucată',
      fork: 'Un proces pentru fiecare bucată',
      pipe: 'Trimite cifrele înapoi',
      wait: 'Așteaptă-i pe toți',
      check: 'Verifică munca în echipă',
    },
  },
  'c/pgm-image-tool': {
    title: 'Unealtă pentru imagini PGM',
    summary:
      'O unealtă de terminal pentru scanări alb-negru: citește în memorie o imagine PGM, o arată ca text, o inversează, o luminează, o oglindește, o rotește, o decupează, o estompează și o salvează.',
    steps: {
      read: 'Citește imaginea',
      show: 'O previzualizare',
      invert: 'Inversează și luminează',
      rotate: 'Oglindește și rotește',
      crop: 'Decupează',
      blur: 'Estompează',
      stats: 'Statistici',
      save: 'Salvează',
    },
  },
  'c/print-spooler': {
    title: 'Coada de tipărire',
    summary:
      'Programul dintre un birou și imprimantele lui, cu o listă înlănțuită drept coadă: întâi lucrările urgente, tipărire minut cu minut, lucrări anulate, hârtie blocată și un raport.',
    steps: {
      printers: 'Imprimantele',
      submit: 'Trimite o lucrare',
      queue: 'Ordinea din coadă',
      tick: 'Tipărirea',
      cancel: 'Anulează',
      jam: 'Hârtie blocată',
      report: 'Raportul biroului',
      cleanup: 'Curățenie',
    },
  },
  'c/rle-compressor': {
    title: 'Compresorul de niveluri',
    summary:
      'Împachetează hărțile unui joc pixel art cu codare pe secvențe, despachetează-le la loc, găsește datele stricate și arată că nu s-a pierdut nimic.',
    steps: {
      mode: 'Ce faci cu rândurile',
      runs: 'Secvențe',
      'long-runs': 'Secvențe lungi',
      saved: 'Cât s-a economisit',
      expand: 'Decomprimarea',
      broken: 'Date stricate',
      check: 'Dovedește',
    },
  },
  'c/vending-machine': {
    title: 'Automatul de gustări',
    summary:
      'Creierul unui automat de gustări: produse și prețuri, monede la intrare, gustarea și restul la ieșire în monede adevărate din tuburile lui și raportul tehnicianului.',
    steps: {
      load: 'Încarcă produsele',
      list: 'Arată produsele',
      coin: 'Introdu monede',
      buy: 'Cumpără',
      change: 'Restul, în monede adevărate',
      refund: 'Dă banii înapoi',
      technician: 'Vizita tehnicianului',
      'bad-input': 'Date greșite',
    },
  },
  'c/warehouse-robot': {
    title: 'Robotul din depozit',
    summary:
      'Conduce un robot de depozit între stații pe o hartă desenată din caractere: cele mai scurte drumuri prin căutare în lățime, tot traseul și drumul desenat pe hartă.',
    steps: {
      map: 'Harta și comanda',
      search: 'Cât de departe e totul',
      leg: 'O etapă',
      round: 'Tot traseul',
      blocked: 'Când nu poate merge',
      route: 'Desenează drumul',
    },
  },
  'c/weather-packets': {
    title: 'Pachete meteo',
    summary:
      'Despachetează cu operații pe biți rapoarte meteo strânse în numere de 32 de biți, aruncă-le pe cele stricate, fă rezumatul fiecărei stații și împachetează rapoarte în sens invers.',
    steps: {
      layout: 'Pachetul',
      receive: 'Primește un pachet',
      fields: 'Temperatură, umiditate, vânt',
      flags: 'Indicatori',
      broken: 'Pachete stricate',
      stations: 'Rezumatul stațiilor',
      encode: 'Împachetează un raport',
    },
  },
  'java/car-rental': {
    title: 'Închirieri auto',
    summary:
      'Un birou de închirieri cu mașini, o dubă și scutere, fiecare cu prețul calculat în felul lui prin moștenire: închirieri, returnări, revizii la fiecare 1000 km și un raport al lunii.',
    steps: {
      fleet: 'Flota',
      list: 'Lista vehiculelor',
      rent: 'Închiriază',
      return: 'Returnează și plătește',
      available: 'Ce e liber',
      service: 'Revizia',
      customer: 'Clienții',
      report: 'Raportul lunii',
    },
  },
  'java/chess-moves': {
    title: 'Mutări de șah',
    summary:
      'O tablă de șah pentru un club de copii care verifică fiecare mutare: fiecare piesă e o clasă cu felul ei de a se muta, mutări pe rând, capturi, pioni, șah, șah mat și pat.',
    steps: {
      board: 'Tabla',
      pieces: 'Piesele sunt clase',
      moves: 'Mutări pe rând',
      path: 'Nimic în cale',
      pawns: 'Pionii',
      check: 'Șah',
      end: 'Sfârșitul partidei',
    },
  },
  'java/config-parser': {
    title: 'Cititor de setări',
    summary:
      'Citește setările JSON ale unui joc, grupuri în grupuri, cu un parser recursiv al tău: tokenuri, orice adâncime, setări găsite după calea lor și fișiere stricate semnalate.',
    steps: {
      input: 'Fișierul și întrebările',
      tokens: 'Tokenuri',
      reader: 'Cititorul recursiv',
      paths: 'Găsește o setare',
      types: 'Ce fel de valoare e',
      errors: 'Fișiere stricate',
      print: 'Scrie-o înapoi',
    },
  },
  'java/drawing-undo': {
    title: 'Desen cu anulare',
    summary:
      'Un program de desenat pe o grilă de caractere în care fiecare unealtă e un obiect care se poate face și desface: dreptunghiuri, linii, text, umplere, anulare, refacere și istoric.',
    steps: {
      canvas: 'Planșa',
      command: 'O comandă e un obiect',
      lines: 'Linii și cuvinte',
      fill: 'Umple',
      undo: 'Anulare',
      redo: 'Refacere',
      history: 'Istoric',
    },
  },
  'java/order-book': {
    title: 'Registrul bursei',
    summary:
      'Bursa din spatele unui joc de bursă la școală: oferte de cumpărare și de vânzare în cozi cu priorități, tranzacții de îndată ce prețurile se potrivesc, ordine parțiale, ordine la piață și cine ce are.',
    steps: {
      orders: 'Ordine',
      book: 'Registrul',
      matching: 'Potrivirea',
      partial: 'O parte dintr-un ordin',
      'cancel-market': 'Anulări și ordine la piață',
      traders: 'Cine ce are',
    },
  },
  'java/parcel-tracker': {
    title: 'Urmărirea coletelor',
    summary:
      'Urmărește colete între depozite: taxa poștală după greutate, o stare care se schimbă doar în feluri care au sens, livrări ratate, drumul fiecărui colet și coletele întârziate.',
    steps: {
      send: 'Trimite un colet',
      statuses: 'Stări',
      scan: 'Scanări',
      track: 'Urmărește',
      failed: 'Nimeni acasă',
      depot: 'Ce e la depozit',
      report: 'Colete întârziate și raportul',
    },
  },
  'java/pizza-orders': {
    title: 'Comenzi de pizza',
    summary:
      'Programul de comenzi al unei pizzerii: un meniu în trei mărimi, comenzi cu extra, o ofertă pentru comenzile mari, taxa de livrare și cele mai vândute pizza la închidere.',
    steps: {
      menu: 'Meniul',
      sizes: 'Trei mărimi',
      orders: 'Comenzi',
      show: 'Arată o comandă',
      deal: 'Oferta',
      delivery: 'Livrarea',
      report: 'La închidere',
      'bad-input': 'Date greșite',
    },
  },
  'java/playlist': {
    title: 'Lista de redare',
    summary:
      'Playerul de muzică și podcasturi al unei mașini, construit pe o singură clasă generică Playlist: liste separate, bucle for prin Iterable, o amestecare pe care o sămânță o repetă și metode generice.',
    steps: {
      tracks: 'Piese',
      generic: 'O singură clasă pentru amândouă listele',
      iterable: 'Treci prin ea cu for',
      shuffle: 'Amestecare care se repetă',
      fit: 'Încape în drum',
      'generic-methods': 'Metode generice',
    },
  },
  'java/self-checkout': {
    title: 'Casa de autoservire',
    summary:
      'Casa de autoservire a unui supermarket la care fiecare problemă e o excepție a ei: coduri de bare necunoscute, cântarul, verificarea vârstei și plăți care nu merg.',
    steps: {
      products: 'Produsele',
      scan: 'Scanarea și prima ta excepție',
      weight: 'Produse vândute la kilogram',
      age: 'Verificarea vârstei',
      pay: 'Plata',
      finally: 'Numără fiecare încercare',
    },
  },
  'java/smart-home': {
    title: 'Casa inteligentă',
    summary:
      'Un singur hub pentru luminile, caloriferul și prizele unui apartament: interfețe pentru ce poate face fiecare dispozitiv, camere pornite sau oprite deodată și electricitatea consumată de fiecare.',
    steps: {
      devices: 'Dispozitivele',
      status: 'Starea',
      switch: 'Pornit și oprit',
      dim: 'Intensitatea',
      thermostat: 'Termostatul',
      room: 'O cameră întreagă',
      energy: 'Timp și energie',
      bill: 'Factura lunii',
    },
  },
  'linux/homework-inbox': {
    title: 'Temele clasei',
    summary:
      'Treci prin temele trimise de o clasă: ce a venit, ce lipsește, ce fișiere sunt stricate, cine a copiat și cine a lăsat lucrul neterminat.',
    steps: {
      count: 'Ce a venit',
      empty: 'Fișiere stricate',
      missing: 'Cine n-a trimis tema 3',
      copied: 'Cine a copiat',
      todo: 'Lucru neterminat',
      lines: 'Cine a scris cel mai mult',
      folders: 'Un dosar pentru fiecare temă',
    },
  },
  'linux/mailing-list': {
    title: 'Lista de abonați',
    summary:
      'Curăță un an de înscrieri la newsletter până devin o listă la care poți trimite: fără rânduri goale, fără majuscule, fără adrese de două ori, fără adrese stricate și fără cei care au cerut să plece.',
    steps: {
      look: 'Uită-te la înscrieri',
      blank: 'Scoate rândurile goale',
      lower: 'Un singur fel de a scrie',
      once: 'Fiecare o singură dată',
      valid: 'Doar adrese adevărate',
      unsub: 'Scoate-i pe cei care au cerut',
      domains: 'Cine îl citește',
      tidy: 'Fă ordine',
    },
  },
  'linux/config-migration': {
    title: 'Mutarea setărilor',
    summary:
      'Mută trei aplicații pe un server nou de baze de date schimbându-le fișierele de setări cu sed, în siguranță: întâi un backup, apoi o încercare, apoi doar rândurile care trebuie schimbate.',
    steps: {
      map: 'Harta fișierelor de setări',
      find: 'Găsește serverul vechi',
      backup: 'Întâi un backup',
      preview: 'Încearcă schimbarea fără s-o faci',
      host: 'Mută-te pe serverul nou',
      port: 'Portul nou',
      cache: 'Oprește cache-ul',
      check: 'Verifică munca',
    },
  },
  'linux/contacts-merge': {
    title: 'Contactele unite',
    summary:
      'Pune două liste de contacte de pe telefon într-o singură listă pentru un telefon nou: numere scrise la fel, fiecare om o dată, iar numerele care lipsesc sau s-au schimbat, găsite.',
    steps: {
      look: 'Uită-te la ambele liste',
      together: 'Totul într-un fișier',
      numbers: 'Un singur fel de a scrie un număr',
      once: 'Fiecare o singură dată',
      conflict: 'Două numere pentru un nume',
      missing: 'Numere care lipsesc',
      mobiles: 'Mobile și telefoane fixe',
      import: 'Gata de importat',
    },
  },
  'linux/downloads-cleanup': {
    title: 'Ordine în descărcări',
    summary:
      'Sortează un dosar de descărcări dezordonat pe rafturi după felul fișierelor, aruncă gunoiul și copia și găsește fișierele care ocupă cel mai mult loc.',
    steps: {
      stock: 'Numără ce e acolo',
      junk: 'Aruncă gunoiul',
      shelves: 'Fă rafturile',
      sort: 'Sortează după fel',
      copy: 'Șterge copia',
      big: 'Găsește fișierele mari',
      after: 'Înainte și după',
    },
  },
  'linux/incident-timeline': {
    title: 'Cronologia unei pane',
    summary:
      'Pune jurnalele a trei servicii într-o singură cronologie, află ce a oprit plățile unei librării timp de douăzeci de minute și scrie raportul.',
    steps: {
      look: 'Uită-te la jurnale',
      errors: 'Erori pe serviciu',
      tag: 'Spune de unde vine fiecare rând',
      timeline: 'O singură cronologie',
      window: 'Jumătatea de oră care contează',
      first: 'Ce s-a stricat întâi',
      spread: 'Cât de departe s-a întins',
      end: 'Când s-a terminat',
    },
  },
  'linux/manuscript': {
    title: 'Manuscrisul',
    summary:
      'Pregătește un roman scurt pentru tipar din terminal: numărul de cuvinte, un cuprins, notițe și spații duble, un cuvânt folosit prea des și un nume nou pentru erou.',
    steps: {
      words: 'Cât de lung e',
      contents: 'Cuprinsul',
      notes: 'Notițe uitate',
      spaces: 'Spații duble',
      suddenly: 'Prea brusc',
      rename: 'Un nume nou',
      book: 'Cartea',
    },
  },
  'linux/photo-archive': {
    title: 'Arhiva de poze',
    summary:
      'Fă din pozele de pe un telefon o arhivă: capturile de ecran deoparte, un dosar pentru fiecare an, un album de vară, o listă cu toate pozele și dosare pe care nimeni nu le poate schimba din greșeală.',
    steps: {
      look: 'Uită-te la ce a venit de pe telefon',
      screenshots: 'Pune capturile deoparte',
      years: 'Un dosar pentru fiecare an',
      album: 'Albumul de vară',
      index: 'Lista pozelor',
      lock: 'Blochează arhiva',
    },
  },
  'linux/sales-report': {
    title: 'Raportul vânzărilor',
    summary:
      'Fă dintr-o lună de comenzi ale unui magazin de plante, aflate într-un fișier CSV, un raport de vânzări cu awk: încasări, cele mai bune orașe, cele mai vândute plante și cele mai mari comenzi.',
    steps: {
      look: 'Uită-te la fișier',
      data: 'Doar comenzile',
      typo: 'Repară greșeala',
      revenue: 'Ce a intrat',
      biggest: 'Cele mai mari comenzi',
      cities: 'Bani pe oraș',
      products: 'Plante care se vând',
      halves: 'Prima jumătate, a doua jumătate',
    },
  },
  'linux/web-log-detective': {
    title: 'Detectivul din jurnal',
    summary:
      'Citește jurnalul serverului web al unei pizzerii ca să găsești paginile care lipsesc, orele cele mai aglomerate și vizitatorul care încearcă parole la trei dimineața.',
    steps: {
      meet: 'Uită-te la jurnal',
      'not-found': 'Pagini care nu existau',
      visitors: 'Vizitatorii cei mai activi',
      broken: 'Linkuri stricate',
      hours: 'Orele cele mai aglomerate',
      intruder: 'Vizitatorul de noapte',
      bytes: 'Cât s-a trimis',
      report: 'Raportul',
    },
  },
};

// The language the project is shown in when the page is in `lang`: Romanian
// once it has its words here (and so, as projects.test.ts checks, its text,
// tests and the rest), else English. Its text, its tests and its reference all
// come from that one language, so what the student reads is what is checked.
export function projectLang(project: Project, lang: string | undefined): ProjectLang {
  return lang === 'ro' && `${project.language}/${project.slug}` in PROJECTS_RO ? 'ro' : 'en';
}

// The project as the page shows it in `lang`: its Romanian title, summary and
// step titles when it has them, else the English ones
export function localizeProject(project: Project, lang: string): Project {
  const ro = lang === 'ro' ? PROJECTS_RO[`${project.language}/${project.slug}`] : undefined;
  if (!ro) return project;
  return {
    ...project,
    title: ro.title,
    summary: ro.summary,
    steps: project.steps.map((step) => ({ ...step, title: ro.steps[step.id] ?? step.title })),
  };
}
