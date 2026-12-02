export type Lang = "fr" | "en";

interface ProjectCopy {
  category: string;
  discovery: string;
  intro: string;
  description: string;
}

interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Record<Lang, string>;
  capture?: {
    src: string;
    alt: Record<Lang, string>;
  };
}

export interface Project {
  slug: string;
  name: string;
  heroImage: string;
  galleryImage: string;
  platforms: string;
  appStoreId?: string;
  repository?: string;
  visual?: ProjectImage;
  copy: Record<Lang, ProjectCopy>;
}

export const projects: Project[] = [
  {
    slug: "noctis",
    name: "Noctis",
    heroImage: "/img/slide-1.webp",
    galleryImage: "/img/cat-1.webp",
    platforms: "iPhone · iPad",
    appStoreId: "6738321615",
    visual: {
      src: "/img/projects/noctis.webp",
      width: 1440,
      height: 860,
      alt: {
        fr: "Emblème floral de Noctis sur fond doré.",
        en: "Noctis’s floral emblem on a gold background.",
      },
      capture: {
        src: "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/ca/dc/5c/cadc5ccc-7bbb-a0ab-d364-ee11c6c534c8/Simulator_Screenshot_-_iPhone_16_Pro_Max_-_2025-01-02_at_00.02.05.png/320x480bb.jpg",
        alt: {
          fr: "Capture de Noctis sur iPhone publiée sur l’App Store.",
          en: "iPhone screenshot from the Noctis App Store listing.",
        },
      },
    },
    copy: {
      fr: {
        category: "Journal personnel",
        discovery: "Découvrir le journal",
        intro: "J’ai créé Noctis pour réunir dans un même journal le récit d’une journée et l’humeur qui l’accompagne.",
        description: "On peut y raconter sa journée et noter comment on se sent. Au fil des entrées, les tendances aident à repérer les périodes où l’on se sent mieux et à retrouver ce que l’on avait écrit à ce moment-là.",
      },
      en: {
        category: "Personal journal",
        discovery: "Explore the journal",
        intro: "I built Noctis to keep a record of how you feel and the moments behind each mood.",
        description: "You can write about your day and record how you felt. As entries build up, mood trends help you spot the stretches when you felt better and revisit what you wrote at the time.",
      },
    },
  },
  {
    slug: "noctisai",
    name: "NoctisAI",
    heroImage: "/img/slide-2.webp",
    galleryImage: "/img/cat-2.webp",
    platforms: "macOS · iOS",
    repository: "https://github.com/Sebastien972-collab/NoctisAi",
    visual: {
      src: "/img/projects/noctisai-terminal.webp",
      width: 1440,
      height: 860,
      alt: {
        fr: "Dans le terminal, la commande noctis ouvre la conversation avec l’assistant local.",
        en: "Running noctis in the terminal opens a conversation with the local assistant.",
      },
    },
    copy: {
      fr: {
        category: "Agent IA local",
        discovery: "Découvrir l’agent IA",
        intro: "Avec NoctisAI, je développe un agent en Swift qui exécute son modèle directement sur Mac ou iPhone grâce à MLX.",
        description: "Sur Mac, on peut lancer une conversation dans le terminal et lire la réponse au fil de sa génération. Le moteur est aussi disponible sous forme de package Swift pour l’intégrer à une application.",
      },
      en: {
        category: "Local AI agent",
        discovery: "Explore the AI agent",
        intro: "I’m developing NoctisAI in Swift to run a language model directly on a Mac or iPhone using MLX.",
        description: "On a Mac, you can start a conversation in the terminal and read the reply as it arrives. The engine is also available as a Swift package to use in an app.",
      },
    },
  },
  {
    slug: "mynews",
    name: "MyNews",
    heroImage: "/img/slide-3.webp",
    galleryImage: "/img/cat-3.webp",
    platforms: "iPhone · iPad",
    appStoreId: "6447813519",
    visual: {
      src: "/img/projects/mynews.webp",
      width: 1024,
      height: 1024,
      alt: {
        fr: "La Terre vue de l’orbite, une illustration intégrée à MyNews.",
        en: "Earth seen from orbit, an image from MyNews.",
      },
      capture: {
        src: "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource211/v4/a8/cb/08/a8cb0816-4fc6-f853-be54-0ebfe2dd9a5b/faaca215-a858-4973-a166-df28a1edfcca_Simulator_Screenshot_-_iPhone_8_Plus_-_2023-06-13_at_19.51.27.png/392x696bb.png",
        alt: {
          fr: "Capture de MyNews sur iPhone publiée sur l’App Store.",
          en: "iPhone screenshot from the MyNews App Store listing.",
        },
      },
    },
    copy: {
      fr: {
        category: "Lecteur RSS",
        discovery: "Découvrir le lecteur RSS",
        intro: "MyNews réunit les articles des sources que l’on choisit de suivre dans un seul fil de lecture.",
        description: "J’ai développé ce lecteur RSS pour retrouver les dernières publications de plusieurs médias au même endroit. On choisit ses sources et on peut commencer à lire sans créer de compte.",
      },
      en: {
        category: "RSS reader",
        discovery: "Explore the RSS reader",
        intro: "MyNews brings articles from the sources you choose into a single reading feed.",
        description: "I built this RSS reader to keep up with several publications in one place. You choose the sources and can start reading without creating an account.",
      },
    },
  },
];

export function projectPath(project: Project, lang: Lang): string {
  const section = lang === "fr" ? "/projets/" : "/en/projects/";
  return section + project.slug + "/";
}
