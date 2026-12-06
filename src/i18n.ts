export type Lang = 'kk' | 'ru' | 'en' | 'zh';

export const LANGS: Lang[] = ['kk', 'ru', 'en', 'zh'];

export const LANG_LABELS: Record<Lang, string> = {
  kk: 'KK',
  ru: 'RU',
  en: 'EN',
  zh: '中文',
};

export const DEFAULT_LANG: Lang = 'en';
export const LANG_STORAGE_KEY = 'adina-lang';

export interface MetaStrings {
  title: string;
  description: string;
}

export interface NavStrings {
  home: string;
  now: string;
  education: string;
  courses: string;
  projects: string;
  achievements: string;
  languages: string;
  hobbies: string;
  game: string;
  future: string;
  contact: string;
  toggleDark: string;
  toggleLight: string;
  menu: string;
  closeMenu: string;
  langLabel: string;
  openSearch: string;
}

export interface NowStrings {
  eyebrow: string;
  title: string;
  items: string[];
}

export interface HeroStrings {
  eyebrow: string;
  name: string;
  intro: string;
  taglines: string[];
  scroll: string;
  monogramAlt: string;
}

export interface EducationStrings {
  eyebrow: string;
  title: string;
  lyceumName: string;
  lyceumDegree: string;
  lyceumPeriod: string;
  lyceumDesc: string;
  kbtuName: string;
  kbtuDegree: string;
  kbtuPeriod: string;
  kbtuDesc: string;
  altKbtu: string;
}

export interface CourseStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  flipHint: string;
  learned: string;
  items: { name: string; learned: string }[];
}

export interface ProjectStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  liveDemo: string;
  items: {
    name: string;
    description: string;
    tag: string;
  }[];
  altProject1: string;
  altProject2: string;
}

export interface AchievementStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: { title: string; type: string; description: string }[];
}

export interface LanguageSectionStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  learningLabel: string;
  items: { name: string; level: string; percent: number }[];
}

export interface BooksStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: { label: string; title: string; author: string; note: string }[];
}

export interface HobbyStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  closeLightbox: string;
  items: { caption: string; alt: string }[];
}

export interface MeNotMeStrings {
  eyebrow: string;
  title: string;
  me: string;
  notMe: string;
  meItems: string[];
  notMeItems: string[];
}

export interface GameStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  statements: { text: string; isLie: boolean }[];
  reveal: string;
  playAgain: string;
  truthLabel: string;
  lieLabel: string;
  guessHint: string;
  afterGuess: string;
}

export interface FutureStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  dreamBadge: string;
  items: { title: string; description: string }[];
  alts: string[];
  pinAria: string;
  mapTitle: string;
  closeCard: string;
}

export interface ContactStrings {
  eyebrow: string;
  title: string;
  subtitle: string;
  emailLabel: string;
  githubLabel: string;
  copy: string;
  copied: string;
  formName: string;
  formEmail: string;
  formMessage: string;
  formNameError: string;
  formEmailError: string;
  formEmailInvalid: string;
  formMessageError: string;
  formSubmit: string;
  formSuccess: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
}

export interface PrivacyStrings {
  title: string;
  text: string;
}

export interface FooterStrings {
  rights: string;
  creditsTitle: string;
  creditsNote: string;
  sectionHobbies: string;
  sectionFuture: string;
  builtWith: string;
}

export interface PaletteStrings {
  open: string;
  title: string;
  placeholder: string;
  sections: string;
  actions: string;
  langPrefix: string;
  darkAction: string;
  lightAction: string;
  copyEmail: string;
  openGitHub: string;
  close: string;
  noResults: string;
}

export interface HowBuiltStrings {
  eyebrow: string;
  title: string;
  iterations: { title: string; description: string }[];
  qualityLanguages: string;
  qualityTests: string;
  qualityLighthouse: string;
  wrongTitle: string;
  wrongItems: string[];
}

export interface TerminalStrings {
  open: string;
  title: string;
  hint: string;
  unknown: string;
  bye: string;
  help: string[];
  about: string[];
  skills: string[];
  projects: string[];
  languages: string[];
  dream: string[];
}

export interface Strings {
  nav: NavStrings;
  hero: HeroStrings;
  education: EducationStrings;
  courses: CourseStrings;
  projects: ProjectStrings;
  achievements: AchievementStrings;
  languages: LanguageSectionStrings;
  books: BooksStrings;
  hobbies: HobbyStrings;
  meNotMe: MeNotMeStrings;
  game: GameStrings;
  future: FutureStrings;
  howBuilt: HowBuiltStrings;
  terminal: TerminalStrings;
  now: NowStrings;
  palette: PaletteStrings;
  contact: ContactStrings;
  privacy: PrivacyStrings;
  footer: FooterStrings;
  meta: MetaStrings;
}

const kk: Strings = {
  meta: {
    title: 'Адина Оспанбаева — Ақпараттық жүйелер студенті',
    description:
      'Алматы қаласындағы KBTU университетінің Ақпараттық жүйелер мамандығының 3-курс студенті Адина Оспанбаеваның жеке веб-сайты.',
  },
  nav: {
    home: 'Басты бет',
    now: 'Қазір',
    education: 'Білім',
    courses: 'Пәндер',
    projects: 'Жобалар',
    achievements: 'Жетістіктер',
    languages: 'Тілдер',
    hobbies: 'Хобби',
    game: 'Ойын',
    future: 'Тізім',
    contact: 'Байланыс',
    toggleDark: 'Қараңғы режимді қосу',
    toggleLight: 'Жарық режимін қосу',
    menu: 'Мәзір',
    closeMenu: 'Мәзірді жабу',
    langLabel: 'Тіл',
    openSearch: 'Іздеу немесе мәзірді ашу',
  },
  hero: {
    eyebrow: 'Ақпараттық жүйелер · KBTU · Алматы',
    name: 'Адина Оспанбаева',
    intro: 'Ақпараттық жүйелер студенті: код, таулар және саяхатты сүйемін.',
    taglines: [
      'Ақпараттық жүйелер студенті',
      'Тауда шаңғы тебуді ұнатамын',
      'Кітап оқуды сүйемін',
      'Код жазамын және саяхаттаймын',
    ],
    scroll: 'Төмен сырғытыңыз',
    monogramAlt: 'Адинаның монограммасы — «А» әрпі',
  },
  education: {
    eyebrow: 'Білім беру жолы',
    title: 'Білім',
    lyceumName: '№71 Лицейі',
    lyceumDegree: 'Орта білім',
    lyceumPeriod: '— 2024',
    lyceumDesc: 'Алматы қаласындағы №71 лицейін 2024 жылы бітірдім.',
    kbtuName: 'KBTU университеті',
    kbtuDegree: 'Ақпараттық жүйелер',
    kbtuPeriod: '2024 — қазіргі уақыт',
    kbtuDesc:
      'Қазақ-Британ техникалық университетінің Ақпараттық жүйелер мамандығында 3-курс студентімін.',
    altKbtu: 'KBTU университетінің менің фотоға түсірген суретім',
  },
  courses: {
    eyebrow: 'Оқып жүрген пәндерім',
    title: 'Пәндер',
    subtitle: 'Картаны бұрып, әр пәннен нені үйренгенімді көріңіз.',
    flipHint: 'Картаны бұру үшін басыңыз',
    learned: 'Мен нені үйрендім',
    items: [
      {
        name: 'Бағдарламалық жасақтама инженериясы',
        learned: 'Талаптарды жинау, тесттеу, ЖИ-көмекпен дамыту және код-ревьюді үйрендім.',
      },
      {
        name: 'Power BI / Бизнес-аналитика',
        learned: 'Деректер модельдерін құрып, дашборд жасауды үйрендім.',
      },
      {
        name: 'Киберқауіпсіздік негіздері',
        learned: 'Қауіптер, желі қауіпсіздігі негіздері және Packet Tracer зертханаларын өттім.',
      },
      {
        name: 'Академиялық оқу',
        learned: 'Академиялық мәтіндерді ағылшынша оқып, түйіндеуді үйрендім.',
      },
      {
        name: 'Ақпараттық жүйелер негіздері',
        learned: 'Ақпараттық жүйелер ұйымды қалай қолдайтынын түсіндім.',
      },
      {
        name: 'Ақпараттық жүйелер үшін бизнес негіздері',
        learned: 'Бизнес-үдерістер және оларды қолдайтын технологияларды үйрендім.',
      },
    ],
  },
  projects: {
    eyebrow: 'Бағдарламалық жасақтама инженериясы пәнінің жобалары',
    title: 'Жобалар',
    subtitle: 'Екі жеке курстық жоба.',
    liveDemo: 'Сайтты ашу',
    items: [
      {
        name: 'Smart Campus Room Availability Checker',
        description:
          'Кампустағы бос оқу бөлмелерін көрсететін қосымша. Студенттерге бос аудиторияны тез табуға көмектеседі.',
        tag: 'Веб-қосымша',
      },
      {
        name: 'Student Expense Tracker',
        description:
          'Студенттік шығындарды бақылауға арналған қосымша. Шығындарды жіктеп, бюджетті басқаруға көмектеседі.',
        tag: 'Веб-қосымша',
      },
    ],
    altProject1: 'Smart Campus жобасының скриншоты',
    altProject2: 'Student Expense Tracker жобасының скриншоты',
  },
  achievements: {
    eyebrow: 'Жетістіктер мен қызметтер',
    title: 'Жетістіктер',
    subtitle: 'Оқу жетістіктері мен сыныптан тыс қызметтер.',
    items: [
      {
        title: 'Мемлекеттік грант',
        type: 'Жетістік',
        description: 'KBTU-де ақылы оқудан мемлекеттік грантқа көштім.',
      },
      {
        title: 'Қазақстан тарихы олимпиадасы',
        type: 'Олимпиада',
        description: 'Мектеп кезінде Қазақстан тарихы пәнінен олимпиадаларға қатысқанмын.',
      },
      {
        title: 'Топтық жобалар',
        type: 'Тәжірибе',
        description: 'ОБП және Веб-бағдарламалау пәндерінде топтық жобалармен жұмыс істедім.',
      },
    ],
  },
  languages: {
    eyebrow: 'Тілдік дағдыларым',
    title: 'Тілдер',
    subtitle: 'Тілдермен жұмыс істеу — маңызды дағды.',
    learningLabel: 'үйренуде',
    items: [
      { name: 'Қазақша', level: 'Ана тілі', percent: 100 },
      { name: 'Орысша', level: 'Еркін', percent: 100 },
      { name: 'Ағылшынша', level: 'Еркін', percent: 90 },
      { name: 'Қытайша', level: 'Үйренуде', percent: 25 },
      { name: 'Түрікше', level: 'Бастауыш', percent: 35 },
    ],
  },
  books: {
    eyebrow: 'Сөремде',
    title: 'Кітаптар',
    subtitle: 'Ашу үшін кітапты басыңыз.',
    items: [
      {
        label: 'Сүйікті кітабым',
        title: '«Таңғы сағат 5 клубы»',
        author: 'Робин Шарма',
        note: 'Тәртіп пен күнді дұрыс бастау туралы кітап.',
      },
      {
        label: 'Қазір оқып жүрмін',
        title: '«Желмен ұшқандар», 2-том',
        author: 'Маргарет Митчелл',
        note: "Скарлетт О'Хара туралы классикалық романның екінші томы.",
      },
      {
        label: 'Оқығым келеді',
        title: '«Абай жолы»',
        author: 'Мұхтар Әуезов',
        note: 'Ұлы ақын Абай туралы эпопея-роман.',
      },
    ],
  },
  hobbies: {
    eyebrow: 'Қызығушылықтарым',
    title: 'Хобби',
    subtitle: 'Суретті үлкейту үшін басыңыз.',
    closeLightbox: 'Жабу',
    items: [
      { caption: 'Шаңғы', alt: 'Тауда шаңғы тебетін адам' },
      { caption: 'Жүгіру мен спорт', alt: 'Жүгіріп жатқан адамдар' },
      { caption: 'Кітаптар', alt: 'Кітаптар үйіндісі' },
      { caption: 'Пісіру мен тамақ жасау', alt: 'Үй пісірілген нан-тоқаш' },
      { caption: 'Атпен жүру', alt: 'Жылқының үстіндегі адам' },
      { caption: 'Саяхат', alt: 'Ұшақ терезесінен бұлттар' },
    ],
  },
  meNotMe: {
    eyebrow: 'Менікі / Менікі емес',
    title: 'Менікі / Менікі емес',
    me: 'Менікі',
    notMe: 'Менікі емес',
    meItems: ['Саяхат', 'Бағдарламалау', 'Белсенді өмір', 'Адреналин', 'Кітаптар'],
    notMeItems: ['Шулы кештер', 'Күні бойы үйде отыру'],
  },
  game: {
    eyebrow: 'Шағын ойын',
    title: 'Екі ақиқат және бір өтірік',
    subtitle: 'Үш тұжырымның ішінен өтірікті тап.',
    statements: [
      { text: 'Мен Шелек өзенінде рафтингпен айналыстым.', isLie: false },
      { text: 'Мен шашлық пісіре аламын.', isLie: false },
      { text: 'Мен Лондонға барғанмын.', isLie: true },
    ],
    reveal: 'Жауапты көрсету',
    playAgain: 'Қайта ойнау',
    truthLabel: 'Ақиқат',
    lieLabel: 'Өтірік',
    guessHint: 'Қай тұжырым өтірік екенін ойлап көріңіз',
    afterGuess: 'Әзірге жоқ — Лондон менің арман қалам!',
  },
  future: {
    eyebrow: 'Арман тізімім',
    title: 'Болашақ жоспарлар',
    subtitle: 'Оқу мен мансап: шетелде магистратураға түсуді жоспарлап жүрмін — Big Data, деректер аналитикасына арналған қаржы немесе software бағытында болуы мүмкін — және оны жұмыспен қатар алып жүргім келеді; қазір тәжірибе жинау үшін тағылымдамаларға өтінім беріп жүрмін. Төменде — бір күні барғым келетін жерлер.',
    dreamBadge: 'Арман',
    pinAria: 'Картаға белгі: ',
    mapTitle: 'Арман картаға белгілері',
    closeCard: 'Жабу',
    alts: [
      'Лондон қаласының көрінісі',
      'Африка саваннасы',
      'Килиманджаро тауы',
      'Норвегиядағы солтүстік шұғыла',
      'Маврикийдегі киттер',
      'Тибет таулары',
      'Балидегі йога',
      'Қытайдағы Ұлы қорған',
    ],
    items: [
      { title: 'Лондон', description: 'Арман қалам — бір күні міндетті түрде баратын боламын.' },
      { title: 'Африкадағы safari', description: 'Саваннада жабайы аңдарды көру.' },
      { title: 'Килиманджаро', description: 'Шыңға шығып, өзімді сынақтан өткізгім келеді.' },
      { title: 'Норвегиядағы солтүстік шұғыла', description: 'Аспандағы жарқылдақ жарықты көру.' },
      { title: 'Маврикийдегі киттер', description: 'Океандағы орасан жануарларды көру.' },
      { title: 'Тибет', description: 'Таулы жерлерде рухани тынығу.' },
      { title: 'Балидегі йога', description: 'Тыныштық пен тепе-теңдік тәжірибесі.' },
      { title: 'Қытайдың Ұлы қорғаны', description: 'Тарихи құрылымды басып өту.' },
    ],
  },
  howBuilt: {
    eyebrow: 'Сайт қалай жасалды',
    title: 'Бұны қалай жасадым',
    iterations: [
      {
        title: '1-итерация',
        description: 'Алғашқы сұраныс және алғашқы нұсқа.',
      },
      {
        title: '2-итерация',
        description:
          'Менің шолымнан кейін: сынылған суреттер, ойлап табылған фото авторлары және қазақша мәтіндер түзетілді.',
      },
      {
        title: '3-итерация',
        description: 'Арман картасы, қытай тілі және пәрмендер палитрасы.',
      },
      {
        title: 'Жариялануы',
        description: 'InfinityFree хостингі, HTTPS қорғанысымен.',
      },
    ],
    qualityLanguages: 'Тілдер',
    qualityTests: 'Автоматты тесттер',
    qualityLighthouse: 'Lighthouse баллы',
    wrongTitle: 'ЖИ не дұрыс емес еді, мен түзеттім',
    wrongItems: [
      '«Білім» және «Арман тізімім» бөлімдеріндегі сынған сурет сілтемелері',
      'Авторлар тізіміндегі ойлап табылған фотограф аттары',
      'Қытайша аттың қате жазылуы — 阿季娜 阿迪娜 болуы керек еді',
      '3-итерация жоспары дайын делінген, бірақ пәрмендер палитрасы, «Қазір» бөлімі мен прогресс жолағы болмады',
    ],
  },
  terminal: {
    open: 'Терминалды ашу',
    title: 'Терминал',
    hint: 'Көмек үшін «help» жазыңыз. Шығу үшін Esc.',
    unknown: 'Белгісіз пәрмен. «help» жазыңыз.',
    bye: 'Көріскенше!',
    help: [
      'Бұл — менің сайтыма кірген шағын терминал.',
      'Пәрмендер: help, about, skills, projects, languages, dream, clear, exit.',
    ],
    about: [
      'Адина Оспанбаева — KBTU-де Ақпараттық жүйелер мамандығының 3-курс студенті.',
      'Алматы қаласында тұрамын. Код, таулар және саяхат — менің қызығушылығым.',
    ],
    skills: [
      'Бағдарламалау: JavaScript / TypeScript, React, Python негіздері',
      'Деректер аналитикасы: Power BI',
      'Желі қауіпсіздігі негіздері, Packet Tracer',
    ],
    projects: [
      'Smart Campus Room Availability Checker — кампустағы бос бөлмелерді көрсетеді',
      'Student Expense Tracker — студенттік шығындарды бақылайды',
      'Екеуі де «Жобалар» бөлімінде тірі демо сілтемесі бар',
    ],
    languages: [
      'Қазақша — ана тілім',
      'Орысша — еркін',
      'Ағылшынша — еркін',
      'Қытайша — үйренемін',
      'Түрікше — бастауыш',
    ],
    dream: [
      'Арманым — Лондонға бару.',
      'Тағы: Африкадағы safari, Килиманджаро, Норвегиядағы солтүстік шұғыла,',
      'Маврикийдегі киттер, Тибет, Балидегі йога және Ұлы қорған.',
    ],
  },
  now: {
    eyebrow: 'Қазір',
    title: 'Қазір немен айналысамын',
    items: [
      'Қытай тілін үйренемін',
      'KBTU-де Ақпараттық жүйелер мамандығының 3-курсында оқимын',
      'Кітап оқимын',
      'Саяхатты жоспарлаймын',
    ],
  },
  palette: {
    open: 'Іздеу немесе мәзірді ашу',
    title: 'Мәзір',
    placeholder: 'Бөлім немесе әрекет таңдаңыз...',
    sections: 'Бөлімдер',
    actions: 'Әрекеттер',
    langPrefix: 'Тіл: ',
    darkAction: 'Қараңғы режимді қосу',
    lightAction: 'Жарық режимін қосу',
    copyEmail: 'Поштаны көшіру',
    openGitHub: 'GitHub профилім',
    close: 'Жабу',
    noResults: 'Ештеңе табылмады',
  },
  contact: {
    eyebrow: 'Байланыс',
    title: 'Хат жазыңыз',
    subtitle: 'Сұрақтарыңыз болса, хабарласыңыз. Форма сіздің пошта қосымшаңызды ашады.',
    emailLabel: 'Электрондық пошта',
    githubLabel: 'GitHub профилім',
    copy: 'Көшіру',
    copied: 'Көшірілді!',
    formName: 'Атыңыз',
    formEmail: 'Электрондық поштаңыз',
    formMessage: 'Хабарлама',
    formNameError: 'Атыңызды енгізіңіз',
    formEmailError: 'Поштаңызды енгізіңіз',
    formEmailInvalid: 'Дұрыс пошта мекенжайын енгізіңіз',
    formMessageError: 'Хабарлама енгізіңіз',
    formSubmit: 'Жіберу',
    formSuccess: 'Пошта қосымшаңыз ашылды!',
    namePlaceholder: 'Атыңыз',
    emailPlaceholder: 'siz@email.kz',
    messagePlaceholder: 'Хабарламаңыз...',
  },
  privacy: {
    title: 'Құпиялылық',
    text: 'Бұл сайтта мен жариялауды өзім таңдаған ақпарат қана көрсетілген. Ол ешқандай жеке деректерді жинамайды немесе сақтамайды; браузерде тек тіл мен тақырып таңдауыңыз ғана сақталады.',
  },
  footer: {
    rights: 'Барлық құқықтар қорғалған',
    creditsTitle: 'Сурет авторлары',
    creditsNote:
      'Суреттер Unsplash сайтынан алынды (unsplash.com), Unsplash лицензиясы; KBTU фотоы және жоба скриншоттары — Адина Оспанбаева.',
    sectionHobbies: 'Хобби',
    sectionFuture: 'Арман тізімім',
    builtWith: 'React, TypeScript және Tailwind CSS көмегімен жасалды',
  },
};

const ru: Strings = {
  meta: {
    title: 'Адина Оспанбаева — студентка информационных систем',
    description:
      'Личный сайт Адины Оспанбаевой, студентки 3 курса специальности «Информационные системы» университета KBTU, Алматы.',
  },
  nav: {
    home: 'Главная',
    now: 'Сейчас',
    education: 'Образование',
    courses: 'Предметы',
    projects: 'Проекты',
    achievements: 'Достижения',
    languages: 'Языки',
    hobbies: 'Хобби',
    game: 'Игра',
    future: 'Список',
    contact: 'Контакты',
    toggleDark: 'Включить тёмную тему',
    toggleLight: 'Включить светлую тему',
    menu: 'Меню',
    closeMenu: 'Закрыть меню',
    langLabel: 'Язык',
    openSearch: 'Поиск или меню',
  },
  hero: {
    eyebrow: 'Информационные системы · KBTU · Алматы',
    name: 'Адина Оспанбаева',
    intro: 'Студентка информационных систем: люблю код, горы и путешествия.',
    taglines: [
      'Студентка информационных систем',
      'Люблю кататься на лыжах в горах',
      'Обожаю читать книги',
      'Пишу код и путешествую',
    ],
    scroll: 'Прокрутите вниз',
    monogramAlt: 'Монограмма Адины — буква «А»',
  },
  education: {
    eyebrow: 'Путь образования',
    title: 'Образование',
    lyceumName: 'Лицей №71',
    lyceumDegree: 'Среднее образование',
    lyceumPeriod: '— 2024',
    lyceumDesc: 'Окончила лицей №71 в Алматы в 2024 году.',
    kbtuName: 'Университет KBTU',
    kbtuDegree: 'Информационные системы',
    kbtuPeriod: '2024 — настоящее время',
    kbtuDesc:
      'Студентка 3 курса специальности «Информационные системы» Казахско-Британского технического университета.',
    altKbtu: 'Моё фото кампуса KBTU',
  },
  courses: {
    eyebrow: 'Изучаемые предметы',
    title: 'Предметы',
    subtitle: 'Нажмите на карточку, чтобы узнать, что я изучила.',
    flipHint: 'Нажмите, чтобы перевернуть',
    learned: 'Что я изучила',
    items: [
      {
        name: 'Инженерия программного обеспечения',
        learned: 'Изучила сбор требований, тестирование, разработку с помощью ИИ и код-ревью.',
      },
      {
        name: 'Power BI / Бизнес-аналитика',
        learned: 'Научилась строить модели данных и создавать дашборды.',
      },
      {
        name: 'Основы кибербезопасности',
        learned: 'Освоила угрозы, основы сетевой безопасности и лабораторные работы в Packet Tracer.',
      },
      {
        name: 'Академическое чтение',
        learned: 'Научилась читать и пересказывать академические тексты на английском.',
      },
      {
        name: 'Основы информационных систем',
        learned: 'Поняла, как информационные системы поддерживают организации.',
      },
      {
        name: 'Основы бизнеса для ИС',
        learned: 'Изучила бизнес-процессы и то, как их поддерживают ИТ.',
      },
    ],
  },
  projects: {
    eyebrow: 'Проекты по инженерии ПО',
    title: 'Проекты',
    subtitle: 'Два индивидуальных курсовых проекта.',
    liveDemo: 'Открыть демо',
    items: [
      {
        name: 'Smart Campus Room Availability Checker',
        description:
          'Приложение, показывающее свободные учебные комнаты в кампусе. Помогает студентам быстро найти свободную аудиторию.',
        tag: 'Веб-приложение',
      },
      {
        name: 'Student Expense Tracker',
        description:
          'Приложение для отслеживания студенческих расходов. Помогает классифицировать траты и управлять бюджетом.',
        tag: 'Веб-приложение',
      },
    ],
    altProject1: 'Скриншот проекта Smart Campus',
    altProject2: 'Скриншот проекта Student Expense Tracker',
  },
  achievements: {
    eyebrow: 'Достижения и активности',
    title: 'Достижения',
    subtitle: 'Учебные достижения и внеучебная активность.',
    items: [
      {
        title: 'Государственный грант',
        type: 'Достижение',
        description: 'Перевелась с платного обучения на государственный грант в KBTU.',
      },
      {
        title: 'Олимпиады по истории Казахстана',
        type: 'Олимпиада',
        description: 'Участвовала в олимпиадах по истории Казахстана в школе.',
      },
      {
        title: 'Командные проекты',
        type: 'Опыт',
        description: 'Работала в команде над проектами по ООП и веб-программированию.',
      },
    ],
  },
  languages: {
    eyebrow: 'Языковые навыки',
    title: 'Языки',
    subtitle: 'Работа с языками — важный навык.',
    learningLabel: 'изучаю',
    items: [
      { name: 'Казахский', level: 'Родной', percent: 100 },
      { name: 'Русский', level: 'Свободно', percent: 100 },
      { name: 'Английский', level: 'Свободно', percent: 90 },
      { name: 'Китайский', level: 'Изучаю', percent: 25 },
      { name: 'Турецкий', level: 'Базовый', percent: 35 },
    ],
  },
  books: {
    eyebrow: 'На моей полке',
    title: 'Книги',
    subtitle: 'Нажмите на книгу, чтобы открыть.',
    items: [
      {
        label: 'Любимая книга',
        title: '«Клуб 5 часов утра»',
        author: 'Робин Шарма',
        note: 'Книга о дисциплине и правильном начале дня.',
      },
      {
        label: 'Читаю сейчас',
        title: '«Унесённые ветром», том 2',
        author: 'Маргарет Митчелл',
        note: "Второй том классического романа о Скарлетт О'Хара.",
      },
      {
        label: 'Хочу прочитать',
        title: '«Путь Абая»',
        author: 'Мухтар Ауэзов',
        note: 'Великий роман-эпопея о казахском поэте Абае.',
      },
    ],
  },
  hobbies: {
    eyebrow: 'Мои интересы',
    title: 'Хобби',
    subtitle: 'Нажмите на фото, чтобы увеличить.',
    closeLightbox: 'Закрыть',
    items: [
      { caption: 'Лыжи', alt: 'Человек катается на лыжах в горах' },
      { caption: 'Бег и спорт', alt: 'Бегущие люди' },
      { caption: 'Книги', alt: 'Стопка книг' },
      { caption: 'Выпечка и готовка', alt: 'Домашняя выпечка' },
      { caption: 'Верховая езда', alt: 'Человек верхом на лошади' },
      { caption: 'Путешествия', alt: 'Облака из окна самолёта' },
    ],
  },
  meNotMe: {
    eyebrow: 'Моё / Не моё',
    title: 'Моё / Не моё',
    me: 'Моё',
    notMe: 'Не моё',
    meItems: ['Путешествия', 'Программирование', 'Активный образ жизни', 'Адреналин', 'Книги'],
    notMeItems: ['Шумные вечеринки', 'Сидеть дома весь день'],
  },
  game: {
    eyebrow: 'Мини-игра',
    title: 'Две правды и ложь',
    subtitle: 'Найди ложное утверждение из трёх.',
    statements: [
      { text: 'Я ходила на рафтинг по реке Шелек.', isLie: false },
      { text: 'Я умею готовить шашлык.', isLie: false },
      { text: 'Я уже была в Лондоне.', isLie: true },
    ],
    reveal: 'Показать ответ',
    playAgain: 'Играть снова',
    truthLabel: 'Правда',
    lieLabel: 'Ложь',
    guessHint: 'Угадайте, какое утверждение — ложь',
    afterGuess: 'Ещё нет — Лондон мой город мечты!',
  },
  future: {
    eyebrow: 'Список мечты',
    title: 'Планы на будущее',
    subtitle: 'Учёба и карьера: планирую магистратуру за границей — возможно, Big Data, финансы для аналитики данных или software — и хочу совмещать её с работой; сейчас подаюсь на стажировки, чтобы набраться опыта. Ниже — места, где я хочу побывать однажды.',
    dreamBadge: 'Мечта',
    pinAria: 'Метка на карте: ',
    mapTitle: 'Метки на карте мечты',
    closeCard: 'Закрыть',
    alts: [
      'Вид на город Лондон',
      'Африканская саванна',
      'Гора Килиманджаро',
      'Северное сияние в Норвегии',
      'Киты на Маврикии',
      'Горы Тибета',
      'Йога на Бали',
      'Великая Китайская стена',
    ],
    items: [
      { title: 'Лондон', description: 'Город мечты — обязательно поеду однажды.' },
      { title: 'Сафари в Африке', description: 'Увидеть диких животных в саванне.' },
      { title: 'Килиманджаро', description: 'Хочу подняться на вершину и проверить себя.' },
      { title: 'Северное сияние в Норвегии', description: 'Увидеть северное сияние на небе.' },
      { title: 'Киты на Маврикии', description: 'Наблюдать за китами в океане.' },
      { title: 'Тибет', description: 'Духовный отдых в горах.' },
      { title: 'Йога на Бали', description: 'Практика спокойствия и баланса.' },
      { title: 'Великая Китайская стена', description: 'Пройти по историческому сооружению.' },
    ],
  },
  howBuilt: {
    eyebrow: 'Как сделан сайт',
    title: 'Как я это сделала',
    iterations: [
      {
        title: 'Итерация 1',
        description: 'Первый запрос и первая версия.',
      },
      {
        title: 'Итерация 2',
        description:
          'После моего ревью: исправлены сломанные фото, выдуманные авторы фото и казахские тексты.',
      },
      {
        title: 'Итерация 3',
        description: 'Карта мечты, китайский язык и палитра команд.',
      },
      {
        title: 'Запуск',
        description: 'Хостинг InfinityFree с защитой HTTPS.',
      },
    ],
    qualityLanguages: 'Языка',
    qualityTests: 'Автотеста',
    qualityLighthouse: 'Балл Lighthouse',
    wrongTitle: 'Что ИИ сделал не так — и я исправила',
    wrongItems: [
      'Сломанные ссылки на фото в разделах «Образование» и «Список мечты»',
      'Выдуманные имена фотографов в источниках',
      'Неправильное китайское имя — 阿季娜 вместо 阿迪娜',
      'План итерации 3 был объявлен выполненным, но палитра команд, раздел «Сейчас» и прогресс-бар отсутствовали',
    ],
  },
  terminal: {
    open: 'Открыть терминал',
    title: 'Терминал',
    hint: 'Введите «help» для помощи. Esc — выход.',
    unknown: 'Неизвестная команда. Введите «help».',
    bye: 'До встречи!',
    help: [
      'Это маленький терминал моего сайта.',
      'Команды: help, about, skills, projects, languages, dream, clear, exit.',
    ],
    about: [
      'Адина Оспанбаева — студентка 3 курса «Информационных систем» в KBTU.',
      'Живу в Алматы. Код, горы и путешествия — мои интересы.',
    ],
    skills: [
      'Программирование: JavaScript / TypeScript, React, основы Python',
      'Аналитика данных: Power BI',
      'Основы сетевой безопасности, Packet Tracer',
    ],
    projects: [
      'Smart Campus Room Availability Checker — показывает свободные аудитории',
      'Student Expense Tracker — контролирует студенческие расходы',
      'У обоих есть живые демо в разделе «Проекты»',
    ],
    languages: [
      'Казахский — родной',
      'Русский — свободно',
      'Английский — свободно',
      'Китайский — учу',
      'Турецкий — базовый',
    ],
    dream: [
      'Мечта — попасть в Лондон.',
      'Ещё: сафари в Африке, Килиманджаро, северное сияние в Норвегии,',
      'киты на Маврикии, Тибет, йога на Бали и Великая Китайская стена.',
    ],
  },
  now: {
    eyebrow: 'Сейчас',
    title: 'Чем я занята сейчас',
    items: [
      'Учу китайский',
      'Учусь на 3 курсе «Информационных систем» в KBTU',
      'Читаю книги',
      'Планирую путешествия',
    ],
  },
  palette: {
    open: 'Поиск или меню',
    title: 'Меню',
    placeholder: 'Выберите раздел или действие...',
    sections: 'Разделы',
    actions: 'Действия',
    langPrefix: 'Язык: ',
    darkAction: 'Включить тёмную тему',
    lightAction: 'Включить светлую тему',
    copyEmail: 'Скопировать почту',
    openGitHub: 'Мой GitHub',
    close: 'Закрыть',
    noResults: 'Ничего не найдено',
  },
  contact: {
    eyebrow: 'Связаться',
    title: 'Напишите мне',
    subtitle: 'Если есть вопросы — свяжитесь со мной. Форма откроет ваше почтовое приложение.',
    emailLabel: 'Электронная почта',
    githubLabel: 'Мой GitHub',
    copy: 'Копировать',
    copied: 'Скопировано!',
    formName: 'Ваше имя',
    formEmail: 'Ваша почта',
    formMessage: 'Сообщение',
    formNameError: 'Введите имя',
    formEmailError: 'Введите почту',
    formEmailInvalid: 'Введите корректный адрес почты',
    formMessageError: 'Введите сообщение',
    formSubmit: 'Отправить',
    formSuccess: 'Почтовое приложение открыто!',
    namePlaceholder: 'Ваше имя',
    emailPlaceholder: 'you@email.com',
    messagePlaceholder: 'Ваше сообщение...',
  },
  privacy: {
    title: 'Конфиденциальность',
    text: 'На этом сайте показана только информация, которую я сама выбрала опубликовать. Он не собирает и не хранит персональные данные; в браузере сохраняются только ваш выбор языка и темы.',
  },
  footer: {
    rights: 'Все права защищены',
    creditsTitle: 'Авторы фото',
    creditsNote:
      'Фото с Unsplash (unsplash.com), лицензия Unsplash; фото KBTU и скриншоты проектов — Адина Оспанбаева.',
    sectionHobbies: 'Хобби',
    sectionFuture: 'Список мечты',
    builtWith: 'Создано с помощью React, TypeScript и Tailwind CSS',
  },
};

const en: Strings = {
  meta: {
    title: 'Adina Ospanbayeva — Information Systems student',
    description:
      'Personal website of Adina Ospanbayeva, 3rd-year Information Systems student at KBTU, Almaty.',
  },
  nav: {
    home: 'Home',
    now: 'Now',
    education: 'Education',
    courses: 'Courses',
    projects: 'Projects',
    achievements: 'Achievements',
    languages: 'Languages',
    hobbies: 'Hobbies',
    game: 'Game',
    future: 'Bucket list',
    contact: 'Contact',
    toggleDark: 'Switch to dark mode',
    toggleLight: 'Switch to light mode',
    menu: 'Menu',
    closeMenu: 'Close menu',
    langLabel: 'Language',
    openSearch: 'Search or open menu',
  },
  hero: {
    eyebrow: 'Information Systems · KBTU · Almaty',
    name: 'Adina Ospanbayeva',
    intro: 'Information Systems student who loves code, mountains and travel.',
    taglines: [
      'Information Systems student',
      'I love skiing in the mountains',
      'I devour books',
      'I write code and travel',
    ],
    scroll: 'Scroll down',
    monogramAlt: 'Adina’s monogram — the letter “A”',
  },
  education: {
    eyebrow: 'My education path',
    title: 'Education',
    lyceumName: 'Lyceum No. 71',
    lyceumDegree: 'Secondary education',
    lyceumPeriod: '— 2024',
    lyceumDesc: 'I graduated from Lyceum No. 71 in Almaty in 2024.',
    kbtuName: 'KBTU',
    kbtuDegree: 'Information Systems',
    kbtuPeriod: '2024 — present',
    kbtuDesc:
      'A 3rd-year Information Systems student at the Kazakh-British Technical University.',
    altKbtu: 'My own photo of the KBTU campus',
  },
  courses: {
    eyebrow: 'What I am studying',
    title: 'Courses',
    subtitle: 'Tap a card to flip it and see what I learned.',
    flipHint: 'Tap to flip',
    learned: 'What I learned',
    items: [
      {
        name: 'Software Engineering',
        learned: 'Requirements, testing, AI-assisted development and code review.',
      },
      {
        name: 'Power BI / Business Intelligence',
        learned: 'Building data models and dashboards.',
      },
      {
        name: 'Cybersecurity Essentials',
        learned: 'Threats, network security basics and Packet Tracer labs.',
      },
      {
        name: 'Academic Reading',
        learned: 'Reading and summarising academic texts in English.',
      },
      {
        name: 'Basics of Information Systems',
        learned: 'How information systems support organisations.',
      },
      {
        name: 'Fundamentals of Business for IS',
        learned: 'Business processes and how IT supports them.',
      },
    ],
  },
  projects: {
    eyebrow: 'Software Engineering course projects',
    title: 'Projects',
    subtitle: 'Two individual course projects.',
    liveDemo: 'Live demo',
    items: [
      {
        name: 'Smart Campus Room Availability Checker',
        description:
          'An app that shows which study rooms on campus are free, so students can quickly find a quiet space.',
        tag: 'Web app',
      },
      {
        name: 'Student Expense Tracker',
        description:
          'A budgeting app for students that categorises spending and helps keep money under control.',
        tag: 'Web app',
      },
    ],
    altProject1: 'Screenshot of the Smart Campus project',
    altProject2: 'Screenshot of the Student Expense Tracker project',
  },
  achievements: {
    eyebrow: 'Achievements & activities',
    title: 'Achievements',
    subtitle: 'Academic accomplishments and extracurricular activities.',
    items: [
      {
        title: 'State grant',
        type: 'Achievement',
        description: 'Moved from paid tuition to a state grant at KBTU.',
      },
      {
        title: 'History of Kazakhstan olympiads',
        type: 'Olympiad',
        description: 'Took part in History of Kazakhstan olympiads at school.',
      },
      {
        title: 'Team projects',
        type: 'Experience',
        description: 'Team projects in Object-Oriented Programming and Web Programming courses.',
      },
    ],
  },
  languages: {
    eyebrow: 'Language skills',
    title: 'Languages',
    subtitle: 'Working across languages is an important skill.',
    learningLabel: 'learning',
    items: [
      { name: 'Kazakh', level: 'Native', percent: 100 },
      { name: 'Russian', level: 'Fluent', percent: 100 },
      { name: 'English', level: 'Fluent', percent: 90 },
      { name: 'Chinese', level: 'Learning', percent: 25 },
      { name: 'Turkish', level: 'Basic', percent: 35 },
    ],
  },
  books: {
    eyebrow: 'On my shelf',
    title: 'Books',
    subtitle: 'Tap a book to open it.',
    items: [
      {
        label: 'Favourite book',
        title: 'The 5AM Club',
        author: 'Robin Sharma',
        note: 'A book about discipline and a strong morning routine.',
      },
      {
        label: 'Reading now',
        title: 'Gone with the Wind, Vol. 2',
        author: 'Margaret Mitchell',
        note: "The second volume of the classic novel about Scarlett O'Hara.",
      },
      {
        label: 'Want to read',
        title: 'The Path of Abai',
        author: 'Mukhtar Auezov',
        note: 'The great epic novel about the Kazakh poet Abai.',
      },
    ],
  },
  hobbies: {
    eyebrow: 'What I love doing',
    title: 'Hobbies',
    subtitle: 'Tap a photo to enlarge it.',
    closeLightbox: 'Close',
    items: [
      { caption: 'Skiing', alt: 'A person skiing in the mountains' },
      { caption: 'Running & sport', alt: 'People running' },
      { caption: 'Books', alt: 'A stack of books' },
      { caption: 'Baking & cooking', alt: 'Home-baked pastries' },
      { caption: 'Horse riding', alt: 'A person riding a horse' },
      { caption: 'Travel', alt: 'Clouds seen from an airplane window' },
    ],
  },
  meNotMe: {
    eyebrow: 'Me / Not me',
    title: 'Me / Not me',
    me: 'Me',
    notMe: 'Not me',
    meItems: ['Travel', 'Programming', 'Active lifestyle', 'Adrenaline', 'Books'],
    notMeItems: ['Noisy parties', 'Staying home all day'],
  },
  game: {
    eyebrow: 'Mini game',
    title: 'Two truths and a lie',
    subtitle: 'Spot the false statement out of three.',
    statements: [
      { text: 'I went rafting on the Shelek river.', isLie: false },
      { text: 'I can grill shashlik.', isLie: false },
      { text: 'I have already been to London.', isLie: true },
    ],
    reveal: 'Reveal answer',
    playAgain: 'Play again',
    truthLabel: 'Truth',
    lieLabel: 'Lie',
    guessHint: 'Guess which statement is the lie',
    afterGuess: 'Not yet — London is my dream city!',
  },
  future: {
    eyebrow: 'Bucket list dreams',
    title: 'Future plans',
    subtitle: 'Study and career: I plan a master’s degree abroad — maybe in Big Data, finance for data analytics or software — combined with work; right now I apply for internships to gain experience. Below are the places I want to visit one day.',
    dreamBadge: 'Dream',
    pinAria: 'Map pin: ',
    mapTitle: 'Dream map pins',
    closeCard: 'Close',
    alts: [
      'View of London',
      'African savanna',
      'Mount Kilimanjaro',
      'Northern lights in Norway',
      'Whales in Mauritius',
      'Tibet mountains',
      'Yoga in Bali',
      'The Great Wall of China',
    ],
    items: [
      { title: 'London', description: 'My dream city — I will get there one day.' },
      { title: 'Safari in Africa', description: 'Seeing wild animals on the savanna.' },
      { title: 'Kilimanjaro', description: 'Climbing the summit to test myself.' },
      { title: 'Northern lights in Norway', description: 'Watching the aurora dance across the sky.' },
      { title: 'Whales in Mauritius', description: 'Seeing whales in the ocean.' },
      { title: 'Tibet', description: 'Spiritual rest in the mountains.' },
      { title: 'Yoga in Bali', description: 'A practice of calm and balance.' },
      { title: 'Great Wall of China', description: 'Walking this historic landmark.' },
    ],
  },
  howBuilt: {
    eyebrow: 'How this was built',
    title: 'How I built this',
    iterations: [
      {
        title: 'Iteration 1',
        description: 'The first prompt and the first version.',
      },
      {
        title: 'Iteration 2',
        description:
          'After my review: fixed broken photos, invented photo credits and Kazakh wording.',
      },
      {
        title: 'Iteration 3',
        description: 'Dream Map, Chinese and the command palette.',
      },
      {
        title: 'Launch',
        description: 'InfinityFree hosting with HTTPS.',
      },
    ],
    qualityLanguages: 'Languages',
    qualityTests: 'Automated tests',
    qualityLighthouse: 'Lighthouse score',
    wrongTitle: 'What AI got wrong and I fixed',
    wrongItems: [
      'Broken image links in Education and Bucket list',
      'Invented photographer names in the credits',
      'Wrong Chinese name — 阿季娜 instead of 阿迪娜',
      'The iteration 3 plan was reported done but the command palette, Now section and progress bar were missing',
    ],
  },
  terminal: {
    open: 'Open terminal',
    title: 'Terminal',
    hint: 'Type “help” for commands. Esc to exit.',
    unknown: 'Unknown command. Type “help”.',
    bye: 'See you around!',
    help: [
      'This is a small terminal for my site.',
      'Commands: help, about, skills, projects, languages, dream, clear, exit.',
    ],
    about: [
      'Adina Ospanbayeva — 3rd-year Information Systems student at KBTU.',
      'I live in Almaty. Code, mountains and travel are my interests.',
    ],
    skills: [
      'Programming: JavaScript / TypeScript, React, Python basics',
      'Data analytics: Power BI',
      'Network security basics, Packet Tracer',
    ],
    projects: [
      'Smart Campus Room Availability Checker — shows free study rooms',
      'Student Expense Tracker — keeps student spending under control',
      'Both have live demo links in the “Projects” section',
    ],
    languages: [
      'Kazakh — native',
      'Russian — fluent',
      'English — fluent',
      'Chinese — learning',
      'Turkish — basic',
    ],
    dream: [
      'My dream is to visit London.',
      'Also: safari in Africa, Kilimanjaro, northern lights in Norway,',
      'whales in Mauritius, Tibet, yoga in Bali and the Great Wall of China.',
    ],
  },
  now: {
    eyebrow: 'Now',
    title: 'What I am up to now',
    items: [
      'Learning Chinese',
      '3rd year of Information Systems at KBTU',
      'Reading books',
      'Planning to travel',
    ],
  },
  palette: {
    open: 'Search or menu',
    title: 'Menu',
    placeholder: 'Pick a section or action...',
    sections: 'Sections',
    actions: 'Actions',
    langPrefix: 'Language: ',
    darkAction: 'Switch to dark mode',
    lightAction: 'Switch to light mode',
    copyEmail: 'Copy email',
    openGitHub: 'My GitHub',
    close: 'Close',
    noResults: 'No results',
  },
  contact: {
    eyebrow: 'Get in touch',
    title: 'Write to me',
    subtitle: 'Have a question? Reach out. The form opens your email app — nothing is stored.',
    emailLabel: 'Email',
    githubLabel: 'My GitHub',
    copy: 'Copy',
    copied: 'Copied!',
    formName: 'Your name',
    formEmail: 'Your email',
    formMessage: 'Message',
    formNameError: 'Please enter your name',
    formEmailError: 'Please enter your email',
    formEmailInvalid: 'Please enter a valid email address',
    formMessageError: 'Please enter a message',
    formSubmit: 'Send',
    formSuccess: 'Your email app should be open!',
    namePlaceholder: 'Your name',
    emailPlaceholder: 'you@email.com',
    messagePlaceholder: 'Your message...',
  },
  privacy: {
    title: 'Privacy',
    text: 'This site shows only information I chose to publish. It does not collect or store any personal data; only your language and theme choice are saved in your browser.',
  },
  footer: {
    rights: 'All rights reserved',
    creditsTitle: 'Photo credits',
    creditsNote:
      'Photos from Unsplash (unsplash.com), Unsplash License; KBTU photo and project screenshots by Adina Ospanbayeva.',
    sectionHobbies: 'Hobbies',
    sectionFuture: 'Bucket list',
    builtWith: 'Built with React, TypeScript and Tailwind CSS',
  },
};

const zh: Strings = {
  meta: {
    title: 'Adina Ospanbayeva 阿迪娜·奥斯潘巴耶娃 — 信息系统专业学生',
    description:
      '阿迪娜·奥斯潘巴耶娃的个人网站，KBTU（哈萨克斯坦-英国技术大学）信息系统专业三年级学生，现居阿拉木图。',
  },
  nav: {
    home: '首页',
    now: '近况',
    education: '教育',
    courses: '课程',
    projects: '项目',
    achievements: '成就',
    languages: '语言',
    hobbies: '爱好',
    game: '游戏',
    future: '心愿清单',
    contact: '联系',
    toggleDark: '切换到深色模式',
    toggleLight: '切换到浅色模式',
    menu: '菜单',
    closeMenu: '关闭菜单',
    langLabel: '语言',
    openSearch: '搜索或打开菜单',
  },
  hero: {
    eyebrow: '信息系统 · KBTU · 阿拉木图',
    name: 'Adina Ospanbayeva',
    intro: '信息系统专业学生，热爱编程、高山和旅行。',
    taglines: [
      '信息系统专业学生',
      '喜欢在山里滑雪',
      '热爱读书',
      '写代码，也旅行',
    ],
    scroll: '向下滚动',
    monogramAlt: '阿迪娜的花押字 — 字母“A”',
  },
  howBuilt: {
    eyebrow: '网站是如何构建的',
    title: '我是如何做这个网站的',
    iterations: [
      {
        title: '第 1 轮',
        description: '第一段提示词和第一个版本。',
      },
      {
        title: '第 2 轮',
        description: '根据我的审阅：修复了损坏的照片、编造的图片署名和哈萨克语文字。',
      },
      {
        title: '第 3 轮',
        description: '梦想地图、中文和命令面板。',
      },
      {
        title: '上线',
        description: 'InfinityFree 托管，支持 HTTPS。',
      },
    ],
    qualityLanguages: '种语言',
    qualityTests: '个自动化测试',
    qualityLighthouse: 'Lighthouse 分数',
    wrongTitle: 'AI 弄错的地方，我已修正',
    wrongItems: [
      '«教育»和«心愿清单»章节中损坏的图片链接',
      '图片署名中编造的摄影师姓名',
      '中文名字写错 — 阿季娜，应为 阿迪娜',
      '第 3 轮计划被报告已完成，但命令面板、「现在」章节和进度条缺失',
    ],
  },
  terminal: {
    open: '打开终端',
    title: '终端',
    hint: '输入“help”查看命令。按 Esc 退出。',
    unknown: '未知命令。请输入“help”。',
    bye: '再见！',
    help: [
      '这是我网站的小终端。',
      '命令：help, about, skills, projects, languages, dream, clear, exit。',
    ],
    about: [
      '阿迪娜·奥斯潘巴耶娃 — KBTU 信息系统专业三年级学生。',
      '我住在阿拉木图，热爱编程、高山和旅行。',
    ],
    skills: [
      '编程：JavaScript / TypeScript、React、Python 基础',
      '数据分析：Power BI',
      '网络安全基础、Packet Tracer',
    ],
    projects: [
      'Smart Campus Room Availability Checker — 显示校园空闲自习室',
      'Student Expense Tracker — 管理学生开支',
      '两个项目的演示链接都在“项目”章节',
    ],
    languages: [
      '哈萨克语 — 母语',
      '俄语 — 流利',
      '英语 — 流利',
      '中文 — 学习中',
      '土耳其语 — 初级',
    ],
    dream: [
      '我的梦想是去伦敦。',
      '还有：非洲狩猎之旅、乞力马扎罗山、挪威的北极光、',
      '毛里求斯的鲸鱼、西藏、巴厘岛的瑜伽和万里长城。',
    ],
  },
  now: {
    eyebrow: '现在',
    title: '我最近在做什么',
    items: [
      '正在学中文',
      'KBTU 信息系统专业三年级在读',
      '阅读书籍',
      '计划旅行',
    ],
  },
  education: {
    eyebrow: '我的求学之路',
    title: '教育',
    lyceumName: '第71中学（Lyceum No. 71）',
    lyceumDegree: '中学教育',
    lyceumPeriod: '— 2024',
    lyceumDesc: '2024年毕业于阿拉木图第71中学。',
    kbtuName: 'KBTU 大学',
    kbtuDegree: '信息系统',
    kbtuPeriod: '2024 — 至今',
    kbtuDesc: '哈萨克斯坦-英国技术大学信息系统专业三年级学生。',
    altKbtu: '我自己拍摄的 KBTU 校园照片',
  },
  courses: {
    eyebrow: '我在学习的课程',
    title: '课程',
    subtitle: '点击卡片翻转，看看我学到了什么。',
    flipHint: '点击翻转',
    learned: '我学到了',
    items: [
      {
        name: '软件工程',
        learned: '需求分析、测试、AI 辅助开发和代码审查。',
      },
      {
        name: 'Power BI / 商业智能',
        learned: '构建数据模型和仪表板。',
      },
      {
        name: '网络安全基础',
        learned: '威胁、网络安全基础和 Packet Tracer 实验室。',
      },
      {
        name: '学术阅读',
        learned: '用英语阅读和总结学术文章。',
      },
      {
        name: '信息系统基础',
        learned: '信息系统如何支持组织运作。',
      },
      {
        name: '信息系统专业的商业基础',
        learned: '业务流程以及 IT 如何支持它们。',
      },
    ],
  },
  projects: {
    eyebrow: '软件工程课程项目',
    title: '项目',
    subtitle: '两个个人课程项目。',
    liveDemo: '打开演示',
    items: [
      {
        name: 'Smart Campus Room Availability Checker',
        description: '显示校园内哪些自习室空闲的应用，帮助学生快速找到安静的空间。',
        tag: '网页应用',
      },
      {
        name: 'Student Expense Tracker',
        description: '面向学生的记账应用，可分类支出并帮助管理预算。',
        tag: '网页应用',
      },
    ],
    altProject1: 'Smart Campus 项目截图',
    altProject2: 'Student Expense Tracker 项目截图',
  },
  achievements: {
    eyebrow: '成就与活动',
    title: '成就',
    subtitle: '学业成绩与课外活动。',
    items: [
      {
        title: '国家奖学金',
        type: '成就',
        description: '在 KBTU 从自费转为国家奖学金（公费）。',
      },
      {
        title: '哈萨克斯坦历史竞赛',
        type: '竞赛',
        description: '中学时参加过哈萨克斯坦历史学科竞赛。',
      },
      {
        title: '团队项目',
        type: '经验',
        description: '在面向对象编程和 Web 编程课程中完成团队项目。',
      },
    ],
  },
  languages: {
    eyebrow: '语言能力',
    title: '语言',
    subtitle: '跨越语言工作是重要的能力。',
    learningLabel: '学习中',
    items: [
      { name: '哈萨克语', level: '母语', percent: 100 },
      { name: '俄语', level: '流利', percent: 100 },
      { name: '英语', level: '流利', percent: 90 },
      { name: '中文', level: '学习中', percent: 25 },
      { name: '土耳其语', level: '初级', percent: 35 },
    ],
  },
  books: {
    eyebrow: '我的书架',
    title: '书',
    subtitle: '点击书本查看。',
    items: [
      {
        label: '最喜欢的书',
        title: '《5AM俱乐部》',
        author: '罗宾·夏玛',
        note: '一本关于自律和早晨习惯的书。',
      },
      {
        label: '正在读',
        title: '《飘》第二卷',
        author: '玛格丽特·米切尔',
        note: '关于斯嘉丽·奥哈拉的经典小说第二卷。',
      },
      {
        label: '想读',
        title: '《阿拜之路》',
        author: '穆赫塔尔·阿乌埃佐夫',
        note: '关于哈萨克诗人阿拜的史诗小说。',
      },
    ],
  },
  hobbies: {
    eyebrow: '我的热爱',
    title: '爱好',
    subtitle: '点击照片放大。',
    closeLightbox: '关闭',
    items: [
      { caption: '滑雪', alt: '在山中滑雪的人' },
      { caption: '跑步与运动', alt: '正在跑步的人们' },
      { caption: '书籍', alt: '一叠书' },
      { caption: '烘焙与烹饪', alt: '自制的糕点' },
      { caption: '骑马', alt: '骑马的人' },
      { caption: '旅行', alt: '从飞机舷窗看到的云海' },
    ],
  },
  meNotMe: {
    eyebrow: '喜欢 / 不喜欢',
    title: '喜欢 / 不喜欢',
    me: '喜欢',
    notMe: '不喜欢',
    meItems: ['旅行', '编程', '活跃的生活方式', '肾上腺素', '书籍'],
    notMeItems: ['喧闹的派对', '整天宅在家里'],
  },
  game: {
    eyebrow: '小游戏',
    title: '两真一假',
    subtitle: '从三句话中找出那句假的。',
    statements: [
      { text: '我在 Shelek 河漂流过。', isLie: false },
      { text: '我会烤羊肉串。', isLie: false },
      { text: '我已经去过伦敦。', isLie: true },
    ],
    reveal: '揭晓答案',
    playAgain: '再玩一次',
    truthLabel: '真',
    lieLabel: '假',
    guessHint: '猜猜哪句话是假的',
    afterGuess: '还没有 — 伦敦是我的梦想之城！',
  },
  future: {
    eyebrow: '心愿清单',
    title: '未来计划',
    subtitle: '学习与职业：我计划出国读硕士——方向可能是大数据（Big Data）、数据分析相关的金融或软件——并希望边读书边工作；目前我在申请各种实习来积累经验。下面是我将来想去的地方。',
    dreamBadge: '梦想',
    pinAria: '地图上的图钉：',
    mapTitle: '梦想地图图钉',
    closeCard: '关闭',
    alts: [
      '伦敦城市景观',
      '非洲草原',
      '乞力马扎罗山',
      '挪威的北极光',
      '毛里求斯的鲸鱼',
      '西藏群山',
      '巴厘岛的瑜伽',
      '中国的万里长城',
    ],
    items: [
      { title: '伦敦', description: '我的梦想之城 — 总有一天会去。' },
      { title: '非洲狩猎之旅', description: '在草原上看见野生动物。' },
      { title: '乞力马扎罗山', description: '登顶挑战自己。' },
      { title: '挪威的北极光', description: '看极光在夜空中舞动。' },
      { title: '毛里求斯的鲸鱼', description: '在海上看鲸鱼。' },
      { title: '西藏', description: '在群山中安放心灵。' },
      { title: '巴厘岛的瑜伽', description: '练习平静与平衡。' },
      { title: '万里长城', description: '行走在历史古迹之上。' },
    ],
  },
  palette: {
    open: '搜索或菜单',
    title: '菜单',
    placeholder: '选择章节或操作…',
    sections: '章节',
    actions: '操作',
    langPrefix: '语言：',
    darkAction: '切换到深色模式',
    lightAction: '切换到浅色模式',
    copyEmail: '复制邮箱',
    openGitHub: '我的 GitHub',
    close: '关闭',
    noResults: '没有结果',
  },
  contact: {
    eyebrow: '联系',
    title: '给我写信',
    subtitle: '有问题吗？欢迎联系。表单会打开你的邮件应用 — 不会保存任何内容。',
    emailLabel: '电子邮箱',
    githubLabel: '我的 GitHub',
    copy: '复制',
    copied: '已复制！',
    formName: '你的名字',
    formEmail: '你的邮箱',
    formMessage: '留言',
    formNameError: '请输入你的名字',
    formEmailError: '请输入你的邮箱',
    formEmailInvalid: '请输入有效的邮箱地址',
    formMessageError: '请输入留言',
    formSubmit: '发送',
    formSuccess: '邮件应用应该已打开！',
    namePlaceholder: '你的名字',
    emailPlaceholder: 'you@email.com',
    messagePlaceholder: '你的留言…',
  },
  privacy: {
    title: '隐私',
    text: '本网站只展示我选择公开的信息。它不收集也不存储任何个人数据；只有你的语言和主题选择会保存在浏览器中。',
  },
  footer: {
    rights: '版权所有',
    creditsTitle: '图片来源',
    creditsNote:
      '照片来自 Unsplash（unsplash.com），Unsplash License；KBTU 照片和项目截图由阿迪娜·奥斯潘巴耶娃提供。',
    sectionHobbies: '爱好',
    sectionFuture: '心愿清单',
    builtWith: '使用 React、TypeScript 和 Tailwind CSS 构建',
  },
};

export const translations: Record<Lang, Strings> = { kk, ru, en, zh };

export function getStrings(lang: Lang): Strings {
  return translations[lang] ?? translations[DEFAULT_LANG];
}

export function getInitialLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved && (LANGS as string[]).includes(saved)) return saved as Lang;
  } catch {
    // ignore
  }
  const nav = navigator.language.toLowerCase();  if (nav.startsWith('kk')) return 'kk';
  if (nav.startsWith('ru')) return 'ru';
  if (nav.startsWith('zh')) return 'zh';
  return DEFAULT_LANG;
}
