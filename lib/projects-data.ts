export interface IProjectLink {
  label: string;
  href: string;
  external?: boolean;
  tone?: 'primary' | 'secondary';
}

export type TProjectPreview = 'image' | 'bibleJeopardy' | 'bearX';

export interface IProjectItem {
  slug: string;
  name: string;
  eyebrow: string;
  summary: string;
  description: string;
  links: IProjectLink[];
  stack: string[];
  preview: TProjectPreview;
  imageSrc?: string;
  imageAlt?: string;
}

export interface IHomeProjectTile {
  key: string;
  projectSlug: IProjectItem['slug'];
  className: string;
  cardClassName: string;
  imageSrc?: string;
  imageAlt?: string;
  sizes?: string;
}

export const financeFlowProject: IProjectItem = {
  slug: 'financeflow',
  name: 'FinanceFlow',
  eyebrow: 'Personal finance platform',
  summary:
    'AI-powered personal finance management for budgeting, subscriptions, exports, and financial insights.',
  description:
    'FinanceFlow helps users track accounts, manage budgets, monitor subscriptions, export reports, and use AI-assisted financial guidance in a modern web app.',
  links: [
    {
      label: 'Access app',
      href: 'https://www.financeflow.dev',
      external: true,
      tone: 'primary',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/FrancoisCoding/personal-finance',
      external: true,
      tone: 'secondary',
    },
  ],
  stack: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS'],
  preview: 'image',
  imageSrc: '/projects/financeflow.png',
  imageAlt: 'FinanceFlow application interface',
};

export const showcasedProjects: IProjectItem[] = [
  {
    slug: 'ward-rounds',
    name: 'Ward Rounds',
    eyebrow: 'Nursing exam practice game',
    summary: 'A nursing exam practice game set in a fictional hospital.',
    description:
      'Ward Rounds lets learners play a sample ward and gives private pilot participants a study library for organizing exam materials and generating practice quizzes.',
    links: [
      {
        label: 'Visit site',
        href: 'https://ward-rounds-three.vercel.app/',
        external: true,
        tone: 'primary',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/FrancoisCoding/ward-rounds',
        external: true,
        tone: 'secondary',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Gemini'],
    preview: 'image',
    imageSrc: '/projects/wardrounds.png',
    imageAlt:
      'Ward Rounds arcade-style study library and sample ward on desktop and phone',
  },
  {
    slug: 'sandbox-volleyball',
    name: 'Sandbox Volleyball',
    eyebrow: 'Beach volleyball tournament site',
    summary:
      'Tournament registration site for Central Florida beach doubles, with schedules, rankings, and a player guide.',
    description:
      'A rebuilt tournament site where teams browse upcoming events, register online, and follow rankings, with an organizer dashboard for capacity, payments, check-in, and standings.',
    links: [
      {
        label: 'Visit site',
        href: 'https://sandbox-volleyball.vercel.app/',
        external: true,
        tone: 'primary',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Zod'],
    preview: 'image',
    imageSrc: '/projects/sbvolley.png',
    imageAlt: 'Sandbox Volleyball tournament site on desktop and phone',
  },
  {
    slug: 'tesla-usb-manager',
    name: 'Tesla USB Manager',
    eyebrow: 'Desktop utility for Tesla media drives',
    summary:
      'Windows desktop app for preparing Tesla-ready USB drives, installing audio, and extracting light show packages.',
    description:
      'A Tauri desktop app that helps Tesla owners prepare USB drives, install Boombox and lock chime audio, convert custom uploads with FFmpeg, and extract compatible light show packages with a guided setup flow.',
    links: [
      {
        label: 'GitHub',
        href: 'https://github.com/FrancoisCoding/tesla-usb-manager',
        external: true,
        tone: 'secondary',
      },
    ],
    stack: ['Tauri', 'Rust', 'React', 'TypeScript', 'FFmpeg'],
    preview: 'image',
    imageSrc: '/projects/telsausbmanager.png',
    imageAlt: 'Tesla USB Manager desktop app preview',
  },
  {
    slug: 'edson-prime-estates',
    name: 'Edson Prime Estates',
    eyebrow: 'Luxury real estate website',
    summary:
      'Curated luxury real estate experience with multilingual content, premium presentation, and schedule-first conversion flow.',
    description:
      'A polished real estate site focused on private collection storytelling, listing discovery, and premium contact flow for high-end residences.',
    links: [
      {
        label: 'Visit site',
        href: 'https://edson-imovies.vercel.app/en',
        external: true,
        tone: 'primary',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/FrancoisCoding/edson-website',
        external: true,
        tone: 'secondary',
      },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'i18n'],
    preview: 'image',
    imageSrc: '/projects/edsonrealestates.png',
    imageAlt: 'Edson Prime Estates landing page preview',
  },
  {
    slug: 'bible-jeopardy',
    name: 'Bible Jeopardy',
    eyebrow: 'Interactive trivia game',
    summary:
      'Fast-paced Bible trivia experience designed for fun, replayability, and group engagement.',
    description:
      'An interactive browser game inspired by Jeopardy-style play, built for quick rounds, clean game flow, and audience participation.',
    links: [
      {
        label: 'Play game',
        href: 'https://francoiscoding.itch.io/bible-jeopardy',
        external: true,
        tone: 'primary',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/FrancoisCoding/bible-jeopardy',
        external: true,
        tone: 'secondary',
      },
    ],
    stack: ['Interactive game UI', 'Trivia mechanics', 'Responsive experience'],
    preview: 'image',
    imageSrc: '/projects/biblejeopardy.png',
    imageAlt: 'Bible Jeopardy project preview',
  },
  {
    slug: 'bear-x',
    name: 'Bear-X',
    eyebrow: 'Retro landing page',
    summary:
      'Pixel-art promotional site with community-first branding, collectible character presentation, and strong visual identity.',
    description:
      'A retro-styled web experience built around a distinctive Bear-X world, with bold typography, avatars, and playful interaction design.',
    links: [
      {
        label: 'Visit site',
        href: 'https://bear-x.netlify.app/',
        external: true,
        tone: 'primary',
      },
      {
        label: 'GitHub',
        href: 'https://github.com/FrancoisCoding/bear-x',
        external: true,
        tone: 'secondary',
      },
    ],
    stack: [
      'Frontend UI',
      'Brand web design',
      'Animation',
      'Responsive layout',
    ],
    preview: 'image',
    imageSrc: '/projects/bearx.png',
    imageAlt: 'Bear-X project preview',
  },
];

export const projectsData = [financeFlowProject, ...showcasedProjects];

export const homeProjectTiles: IHomeProjectTile[] = [
  {
    key: 'ward-rounds',
    projectSlug: 'ward-rounds',
    className: '',
    cardClassName: 'min-h-[24rem] lg:min-h-[31rem]',
    sizes: '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  },
  {
    key: 'sandbox-volleyball',
    projectSlug: 'sandbox-volleyball',
    className: '',
    cardClassName: 'min-h-[24rem] lg:min-h-[31rem]',
    imageSrc: '/projects/sbvolley.png',
    imageAlt: 'Sandbox Volleyball project preview',
    sizes: '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  },
  {
    key: 'financeflow',
    projectSlug: 'financeflow',
    className: '',
    cardClassName: 'min-h-[24rem] lg:min-h-[31rem]',
    imageSrc: '/projects/financeflow.png',
    imageAlt: 'FinanceFlow project preview',
    sizes: '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  },
  {
    key: 'tesla-usb-manager',
    projectSlug: 'tesla-usb-manager',
    className: '',
    cardClassName: 'min-h-[24rem] lg:min-h-[31rem]',
    imageSrc: '/projects/telsausbmanager.png',
    imageAlt: 'Tesla USB Manager desktop app preview',
    sizes: '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  },
  {
    key: 'edson-prime-estates',
    projectSlug: 'edson-prime-estates',
    className: '',
    cardClassName: 'min-h-[24rem] lg:min-h-[31rem]',
    imageSrc: '/projects/edsonrealestates.png',
    imageAlt: 'Edson Prime Estates landing page preview',
    sizes: '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  },
  {
    key: 'bible-jeopardy',
    projectSlug: 'bible-jeopardy',
    className: '',
    cardClassName: 'min-h-[24rem] lg:min-h-[31rem]',
    imageSrc: '/projects/biblejeopardy.png',
    imageAlt: 'Bible Jeopardy project preview',
    sizes: '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  },
  {
    key: 'bear-x',
    projectSlug: 'bear-x',
    className: '',
    cardClassName: 'min-h-[24rem] lg:min-h-[31rem]',
    imageSrc: '/projects/bearx.png',
    imageAlt: 'Bear-X project preview',
    sizes: '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw',
  },
];
