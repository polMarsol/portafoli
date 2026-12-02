// Language-independent project data. Translatable copy (title, context,
// description, image alt) lives in translations.ts under projects.items[id].

export type ProjectId =
  | "necodys"
  | "patoinspector"
  | "dronelab"
  | "dilemma"
  | "pleural"
  | "tissue"
  | "neurosport"
  | "fll";

export interface Project {
  id: ProjectId;
  image: string;
  /** "real" = photo of the project, "screenshot" = the app itself, "illustrative" = stock photo. */
  imageKind: "real" | "screenshot" | "illustrative";
  tags: string[];
  featured?: boolean;
  demo?: string;
  repo?: string;
  thesis?: string;
  /** Why the code isn't public. Only used when `repo` is not set. */
  privateReason?: "internship" | "private";
}

export const projects: Project[] = [
  {
    id: "necodys",
    image: "/projects/necodys.webp",
    imageKind: "illustrative",
    tags: ["Flutter", "FastAPI", "Whisper", "NLP", "LLMs", "Python", "PostgreSQL"],
    featured: true,
    thesis: "/tfg-necodys-pol-marsol.pdf",
    privateReason: "private",
  },
  {
    id: "patoinspector",
    image: "/projects/patoinspector.webp",
    imageKind: "real",
    tags: ["Python", "Anomaly Detection", "PatchCore", "WideResNet50", "Computer Vision", "Cold-start", "Real-time"],
    featured: true,
    demo: "https://www.linkedin.com/posts/davidregordosa_en-engisoft-hemos-estado-experimentando-para-ugcPost-7455920837188042752-Abbm",
    privateReason: "internship",
  },
  {
    id: "dronelab",
    image: "/projects/drone-planning-lab.webp",
    imageKind: "screenshot",
    tags: ["PDDL", "Fast Downward", "VAL", "Automated Planning", "Web"],
    demo: "https://polmarsol.github.io/drone-planning-lab/",
    repo: "https://github.com/polMarsol/drone-planning-lab",
  },
  {
    id: "dilemma",
    image: "/projects/dilemma-court.webp",
    imageKind: "screenshot",
    tags: ["Genetic Algorithms", "Game Theory", "Evolutionary Computation", "Data Visualisation"],
    demo: "https://davifergo.github.io/CI_GA_Prison/",
    repo: "https://github.com/davifergo/CI_GA_Prison",
  },
  {
    id: "pleural",
    image: "/projects/pleural-diagnosis.webp",
    imageKind: "illustrative",
    tags: ["Python", "XGBoost", "LightGBM", "CatBoost", "SHAP", "Optuna", "Scikit-learn"],
    privateReason: "internship",
  },
  {
    id: "tissue",
    image: "/projects/tissue-anomaly.webp",
    imageKind: "illustrative",
    tags: ["Python", "Keras", "U-Net", "Autoencoders", "OpenCV", "GPU"],
    privateReason: "internship",
  },
  {
    id: "neurosport",
    image: "/projects/neurosport.webp",
    imageKind: "illustrative",
    tags: ["Kotlin", "Jetpack Compose", "FastAPI", "LSTM", "Keras", "Firebase", "TFLite"],
    privateReason: "private",
  },
  {
    id: "fll",
    image: "/projects/fll-scoreboard.webp",
    imageKind: "illustrative",
    tags: ["Python", "JavaScript", "GitHub API", "GitHub Actions"],
    demo: "http://dev-scoreboard.firstlegoleague.win/",
    repo: "https://github.com/polMarsol/first-lego-league-scoreboard",
  },
];

export const skills = {
  languages: ["Python", "Java", "Kotlin", "Dart", "C", "PHP", "JavaScript", "TypeScript", "HTML/CSS", "Bash"],
  aiml: ["Scikit-learn", "Keras / TensorFlow", "XGBoost", "LightGBM", "CatBoost", "SHAP", "Optuna", "LSTM", "Autoencoders / U-Net", "NLP", "LLMs", "Whisper", "OpenCV", "PDDL / Automated Planning", "Genetic Algorithms"],
  mobile: ["Android – Jetpack Compose", "Flutter", "TFLite"],
  backend: ["FastAPI", "Flask", "Java Spring", "REST APIs"],
  web: ["React", "Next.js", "Tailwind CSS"],
  databases: ["PostgreSQL", "Firebase", "Supabase", "SQLite / Room"],
  infrastructure: ["AWS", "Docker", "Git / GitHub", "GitHub Actions", "Jupyter"],
} as const;

export type SkillCategory = keyof typeof skills;

export const contactLinks = {
  email: "contact@polmarsol.me",
  phone: "+34 644 603 095",
  phoneHref: "tel:+34644603095",
  github: "https://github.com/polMarsol",
  linkedin: "https://www.linkedin.com/in/pol-marsol",
} as const;
