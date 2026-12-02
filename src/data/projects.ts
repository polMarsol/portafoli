// Language-independent project data. Translatable copy (title, context,
// description, image alt) lives in translations.ts under projects.items[id].

export type ProjectId =
  | "patoinspector"
  | "pleural"
  | "tissue"
  | "necodys"
  | "neurosport"
  | "fll";

export interface Project {
  id: ProjectId;
  image: string;
  /** "real" = actual photo of the project; "illustrative" = stock photo. */
  imageKind: "real" | "illustrative";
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
    id: "patoinspector",
    image: "/projects/patoinspector.webp",
    imageKind: "real",
    tags: ["Python", "Anomaly Detection", "PatchCore", "WideResNet50", "Computer Vision", "Cold-start", "Real-time"],
    featured: true,
    demo: "https://www.linkedin.com/posts/davidregordosa_en-engisoft-hemos-estado-experimentando-para-ugcPost-7455920837188042752-Abbm",
    privateReason: "internship",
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
    id: "necodys",
    image: "/projects/necodys.webp",
    imageKind: "illustrative",
    tags: ["Flutter", "FastAPI", "Python", "NLP", "ML", "PostgreSQL", "Firebase"],
    featured: true,
    thesis: "/tfg-necodys-pol-marsol.pdf",
    privateReason: "private",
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
  aiml: ["Scikit-learn", "Keras / TensorFlow", "XGBoost", "LightGBM", "CatBoost", "SHAP", "Optuna", "LSTM", "Autoencoders / U-Net", "NLP", "OpenCV"],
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
