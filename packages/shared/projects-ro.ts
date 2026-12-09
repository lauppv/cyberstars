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
