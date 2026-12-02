import type { Locale } from "@/i18n/config";
import type { ProjectId, SkillCategory } from "@/data/projects";

export type { Locale };

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  type: string;
  description: string[];
}

interface ProjectCopy {
  title: string;
  context: string;
  description: string;
  image_alt: string;
}

export interface Dictionary {
  meta: { title: string; description: string; og_alt: string };
  a11y: {
    skip: string;
    home: string;
    menu_open: string;
    menu_close: string;
    language: string;
    new_tab: string;
    github: string;
    linkedin: string;
    email: string;
    phone: string;
  };
  nav: Record<"about" | "experience" | "projects" | "education" | "skills" | "contact" | "chat", string>;
  chat: {
    label: string;
    close: string;
    greeting: string;
    suggestions: string[];
    placeholder: string;
    input_label: string;
    send: string;
    thinking: string;
    error: string;
    rate_limited: string;
    daily_limit: string;
    too_long: string;
    disclaimer: string;
  };
  hero: {
    headlineLines: [string, string];
    location: string;
    cta_contact: string;
  };
  about: {
    title: string;
    available: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    photo_alt: string;
  };
  experience: { title: string; items: ExperienceItem[] };
  projects: {
    title: string;
    featured: string;
    private_internship: string;
    private_repo: string;
    view_demo: string;
    view_code: string;
    view_thesis: string;
    real_photo: string;
    illustrative_photo: string;
    items: Record<ProjectId, ProjectCopy>;
  };
  education: {
    title: string;
    degree: string;
    university: string;
    period: string;
    gpa: string;
    notable_title: string;
    subjects: { name: string; grade: string }[];
    certifications: string;
    certs: { name: string; detail: string }[];
    languages_title: string;
    languages: { lang: string; level: string }[];
  };
  skills: { title: string; categories: Record<SkillCategory, string> };
  contact: {
    title: string;
    subtitle: string;
    response: string;
    name_label: string;
    name_placeholder: string;
    email_label: string;
    email_placeholder: string;
    message_label: string;
    message_placeholder: string;
    send: string;
    sending: string;
    success: string;
    error: string;
  };
}

const LINKEDIN_PATO_ALT = {
  en: "PatoInspector set-up: rubber ducks inside a light box, with the live anomaly-detection view on a monitor",
  es: "Montaje de PatoInspector: patitos de goma en una caja de luz con la detección de anomalías en directo en un monitor",
  ca: "Muntatge de PatoInspector: patets de goma dins d'una caixa de llum amb la detecció d'anomalies en directe en un monitor",
};

const en: Dictionary = {
  meta: {
    title: "Pol Marsol — Software Developer · AI & Machine Learning",
    description:
      "Portfolio of Pol Marsol Torras, Computer Engineer specialised in AI and Machine Learning: medical diagnostics, industrial anomaly detection and intelligent mobile apps.",
    og_alt: "Pol Marsol — Software Developer, AI & Machine Learning",
  },
  a11y: {
    skip: "Skip to content",
    home: "Pol Marsol — back to top",
    menu_open: "Open menu",
    menu_close: "Close menu",
    language: "Language",
    new_tab: "(opens in a new tab)",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Email",
    phone: "Phone",
  },
  nav: {
    about: "About",
    experience: "Experience",
    projects: "Projects",
    education: "Education",
    skills: "Skills",
    contact: "Contact",
    chat: "Chat",
  },
  chat: {
    label: "AI Assistant",
    close: "Close",
    greeting: "Hi! I can answer questions about Pol's experience, projects, education and skills.",
    suggestions: ["What does Pol work on?", "Tell me about NECODYS", "Which ML tools does he use?"],
    placeholder: "Ask about Pol…",
    input_label: "Your question",
    send: "Send",
    thinking: "Thinking…",
    error: "Something went wrong. Please try again.",
    rate_limited: "Too many messages. Please wait a moment and try again.",
    daily_limit: "The assistant has reached its daily limit. You can write to Pol at contact@polmarsol.me.",
    too_long: "Please keep your question shorter.",
    disclaimer: "AI-generated answers about Pol only. May contain mistakes.",
  },
  hero: {
    headlineLines: ["SOFTWARE DEVELOPER", "AI & MACHINE LEARNING"],
    location: "Igualada, Barcelona",
    cta_contact: "Contact me",
  },
  about: {
    title: "About me",
    available: "Open to opportunities",
    p1: "I'm a Computer Engineering graduate from Universitat de Lleida, passionate about applying AI and Machine Learning to solve real problems.",
    p2: "I joined ENGISOFT as an intern in October 2025 and was then hired part-time until June 2026. There I built ML models for clinical diagnostics and industrial anomaly detection, served through a Flask web dashboard with REST APIs for real-time inference.",
    p3: "For my bachelor's thesis I built NECODYS — a clinical mobile app for early dyslexia detection in children aged 3–6, in collaboration with the IRB research group — graded 10/10.",
    p4: "I'm looking for opportunities where AI makes a real difference.",
    photo_alt: "Portrait of Pol Marsol",
  },
  experience: {
    title: "Experience",
    items: [
      {
        role: "Software Developer – AI & ML",
        company: "ENGISOFT Cloud Services",
        period: "Jan 2026 – Jun 2026",
        type: "Part-time",
        description: [
          "Hired after the internship to keep developing ML and AI models for medical diagnostics and industrial anomaly detection.",
          "Real-time computer-vision proofs of concept for industrial quality control (PatoInspector, fabric anomaly detection).",
        ],
      },
      {
        role: "Software Developer Intern – AI & ML",
        company: "ENGISOFT Cloud Services",
        period: "Oct 2025 – Jan 2026",
        type: "Internship",
        description: [
          "ML models for clinical diagnosis of pleural diseases with explainability (SHAP).",
          "Clinical web dashboard with Flask backend and REST APIs for interactive real-time inference.",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "BonÀrea",
        period: "Jul 2024 – Aug 2024",
        type: "Internship",
        description: [
          "Full development (HTML frontend + Java backend) of a lottery management module for the corporate intranet across all BonÀrea stores, including business logic and validations.",
        ],
      },
    ],
  },
  projects: {
    title: "Projects",
    featured: "Featured",
    private_internship: "Private (internship)",
    private_repo: "Private repository",
    view_demo: "Live demo",
    view_code: "View code",
    view_thesis: "Read the thesis (PDF)",
    real_photo: "Real photo",
    illustrative_photo: "Illustrative photo",
    items: {
      patoinspector: {
        title: "PatoInspector",
        context: "ENGISOFT · Advanced Factories · 2026",
        description:
          "Real-time cold-start anomaly detection PoC for industrial quality control. A webcam segments each part on the line, then PatchCore with a pretrained WideResNet50 flags deviations from normal using only 10 healthy rubber-duck images and zero defect samples.",
        image_alt: LINKEDIN_PATO_ALT.en,
      },
      pleural: {
        title: "Pleural Disease ML Diagnosis",
        context: "ENGISOFT · 2025",
        description:
          "Multiclass classification system (Heart Failure, Cancer, Parapneumonic, Tuberculosis) on clinical tabular data. XGBoost, LightGBM and CatBoost optimised with Optuna. Clinical explainability with SHAP and One-vs-Rest architecture.",
        image_alt: "Doctor examining a chest X-ray",
      },
      tissue: {
        title: "Tissue Anomaly Detection via Autoencoders",
        context: "ENGISOFT · 2026",
        description:
          "Convolutional U-Net autoencoder for unsupervised defect detection in industrial fabrics using reconstruction error heat maps (MSE). Patch pipeline with data augmentation on GPU, sliding window inference.",
        image_alt: "Workers inspecting textiles in a factory",
      },
      necodys: {
        title: "NECODYS – Early Dyslexia Detection",
        context: "TFG · IRB / UdL · 2026 · Grade: 10/10",
        description:
          "Clinical mobile app for early detection of dyslexia risk in children aged 3–6 through oral discourse analysis. Flutter app + FastAPI backend + NLP morphosyntactic analysis + unsupervised ML. Research project in collaboration with the IRB. Bachelor's thesis graded 10/10.",
        image_alt: "Child using a tablet",
      },
      neurosport: {
        title: "NeuroSport",
        context: "Personal · 2025",
        description:
          "Injury risk and overtraining prediction app for endurance athletes. Android app (Kotlin + Jetpack Compose) with offline-first architecture + FastAPI + LSTM model (RMSE 0.05) + Ollama LLM for personalised recommendations.",
        image_alt: "Athlete preparing to run on a track",
      },
      fll: {
        title: "FLL Scoreboard",
        context: "Personal · 2024",
        description:
          "Gamified leaderboard for First LEGO League teams integrated with GitHub. Tracks points by completed issues and PRs, betting system with virtual 'Bricks' currency, score evolution charts, and weekly statistics.",
        image_alt: "Children building a robotics project",
      },
    },
  },
  education: {
    title: "Education",
    degree: "Bachelor's Degree in Computer Engineering",
    university: "Universitat de Lleida",
    period: "2022 – 2026",
    gpa: "Final average: 8.47 / 10",
    notable_title: "Notable grades",
    subjects: [
      { name: "Bachelor's Thesis (TFG) – NECODYS", grade: "10 – Excellent" },
      { name: "Artificial Intelligence", grade: "10 – Honours" },
      { name: "Internship", grade: "10 – Excellent" },
      { name: "Computer Architecture", grade: "9.8 – Honours" },
      { name: "Languages, Automata & Grammars", grade: "9.7 – Honours" },
      { name: "Networked Computing Platforms", grade: "9.5 – Honours" },
      { name: "Enterprise Software Architectures", grade: "9.1 – Honours" },
      { name: "Databases & Software Engineering II", grade: "9.1 – Honours" },
      { name: "Software Engineering", grade: "9.0 – Honours" },
    ],
    certifications: "Certifications",
    certs: [
      { name: "Cambridge B2 First Certificate", detail: "English · B2" },
      { name: "AWS Cloud Foundations", detail: "Amazon Web Services" },
    ],
    languages_title: "Languages",
    languages: [
      { lang: "Catalan", level: "Native" },
      { lang: "Spanish", level: "Native" },
      { lang: "English", level: "B2" },
    ],
  },
  skills: {
    title: "Skills",
    categories: {
      languages: "Languages",
      aiml: "AI / Machine Learning",
      mobile: "Mobile",
      backend: "Backend & APIs",
      web: "Web",
      databases: "Databases",
      infrastructure: "Infrastructure & Tools",
    },
  },
  contact: {
    title: "Contact",
    subtitle: "Have a project in mind or want to chat? I'd love to hear from you.",
    response: "I usually respond within 24 hours.",
    name_label: "Name",
    name_placeholder: "Your name",
    email_label: "Email",
    email_placeholder: "your@email.com",
    message_label: "Message",
    message_placeholder: "Tell me about your project or opportunity…",
    send: "Send message",
    sending: "Sending…",
    success: "Message sent! I'll get back to you soon.",
    error: "Something went wrong. Please try again or email me directly.",
  },
};

const es: Dictionary = {
  meta: {
    title: "Pol Marsol — Software Developer · IA & Machine Learning",
    description:
      "Portfolio de Pol Marsol Torras, Ingeniero Informático especializado en IA y Machine Learning: diagnóstico médico, detección de anomalías industriales y apps móviles inteligentes.",
    og_alt: "Pol Marsol — Software Developer, IA & Machine Learning",
  },
  a11y: {
    skip: "Saltar al contenido",
    home: "Pol Marsol — volver arriba",
    menu_open: "Abrir menú",
    menu_close: "Cerrar menú",
    language: "Idioma",
    new_tab: "(se abre en una pestaña nueva)",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Correo electrónico",
    phone: "Teléfono",
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    projects: "Proyectos",
    education: "Formación",
    skills: "Habilidades",
    contact: "Contacto",
    chat: "Chat",
  },
  chat: {
    label: "Asistente IA",
    close: "Cerrar",
    greeting: "¡Hola! Puedo responder preguntas sobre la experiencia, los proyectos, la formación y las habilidades de Pol.",
    suggestions: ["¿En qué trabaja Pol?", "Háblame de NECODYS", "¿Qué herramientas de ML usa?"],
    placeholder: "Pregunta sobre Pol…",
    input_label: "Tu pregunta",
    send: "Enviar",
    thinking: "Pensando…",
    error: "Algo ha fallado. Inténtalo de nuevo.",
    rate_limited: "Demasiados mensajes. Espera un momento y vuelve a intentarlo.",
    daily_limit: "El asistente ha llegado a su límite diario. Puedes escribir a Pol a contact@polmarsol.me.",
    too_long: "Por favor, haz la pregunta más corta.",
    disclaimer: "Respuestas generadas por IA, solo sobre Pol. Pueden contener errores.",
  },
  hero: {
    headlineLines: ["SOFTWARE DEVELOPER", "AI & MACHINE LEARNING"],
    location: "Igualada, Barcelona",
    cta_contact: "Contáctame",
  },
  about: {
    title: "Sobre mí",
    available: "Abierto a oportunidades",
    p1: "Soy graduado en Ingeniería Informática por la Universitat de Lleida, apasionado por aplicar la IA y el Machine Learning a resolver problemas reales.",
    p2: "Entré en ENGISOFT como estudiante en prácticas en octubre de 2025 y después me contrataron a media jornada hasta junio de 2026. Allí desarrollé modelos de ML para diagnóstico clínico y detección de anomalías industriales, desplegados en un dashboard web con Flask y APIs REST para inferencia en tiempo real.",
    p3: "Como TFG desarrollé NECODYS — una app móvil clínica para la detección temprana del riesgo de dislexia en niños de 3–6 años, en colaboración con el grupo de investigación IRB — calificado con un 10/10.",
    p4: "Busco oportunidades donde la IA marque la diferencia.",
    photo_alt: "Retrato de Pol Marsol",
  },
  experience: {
    title: "Experiencia",
    items: [
      {
        role: "Software Developer – IA & ML",
        company: "ENGISOFT Cloud Services",
        period: "Ene. 2026 – Jun. 2026",
        type: "Media jornada",
        description: [
          "Contratado tras las prácticas para seguir desarrollando modelos de ML e IA para diagnóstico médico y detección de anomalías industriales.",
          "Pruebas de concepto de visión por computador en tiempo real para control de calidad industrial (PatoInspector, detección de anomalías en tejidos).",
        ],
      },
      {
        role: "Software Developer en prácticas – IA & ML",
        company: "ENGISOFT Cloud Services",
        period: "Oct. 2025 – Ene. 2026",
        type: "Prácticas",
        description: [
          "Modelos de ML para el diagnóstico clínico de enfermedades pleurales con explicabilidad (SHAP).",
          "Dashboard web clínico con backend Flask y APIs REST para inferencia interactiva en tiempo real.",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "BonÀrea",
        period: "Jul. 2024 – Ago. 2024",
        type: "Prácticas",
        description: [
          "Desarrollo completo (frontend HTML + backend Java) del módulo de gestión de lotería para la intranet corporativa de todas las tiendas BonÀrea, incluyendo lógica de negocio y validaciones.",
        ],
      },
    ],
  },
  projects: {
    title: "Proyectos",
    featured: "Destacado",
    private_internship: "Privado (prácticas)",
    private_repo: "Repositorio privado",
    view_demo: "Demo en vivo",
    view_code: "Ver código",
    view_thesis: "Leer la memoria (PDF)",
    real_photo: "Foto real",
    illustrative_photo: "Foto ilustrativa",
    items: {
      patoinspector: {
        title: "PatoInspector",
        context: "ENGISOFT · Advanced Factories · 2026",
        description:
          "PoC de detección de anomalías cold-start en tiempo real para control de calidad industrial. Una webcam segmenta cada pieza de la línea y PatchCore con WideResNet50 preentrenada señala desviaciones de lo normal con solo 10 imágenes de patitos correctos y cero muestras defectuosas.",
        image_alt: LINKEDIN_PATO_ALT.es,
      },
      pleural: {
        title: "Diagnóstico ML de Enfermedades en Líquido Pleural",
        context: "ENGISOFT · 2025",
        description:
          "Sistema de clasificación multiclase (Insuficiencia Cardíaca, Cáncer, Parapneumónico, Tuberculosis) sobre datos clínicos tabulares. XGBoost, LightGBM y CatBoost optimizados con Optuna. Explicabilidad clínica individual y global con SHAP y arquitectura One-vs-Rest.",
        image_alt: "Médico examinando una radiografía de tórax",
      },
      tissue: {
        title: "Detección de Anomalías en Tejidos con Autoencoders",
        context: "ENGISOFT · 2026",
        description:
          "Autoencoder convolucional U-Net para detección no supervisada de defectos en tejidos industriales mediante mapas de calor basados en error de reconstrucción (MSE). Pipeline por patches con data augmentation en GPU, inferencia por sliding window.",
        image_alt: "Operarios inspeccionando tejidos en una fábrica",
      },
      necodys: {
        title: "NECODYS – Detección Temprana de Dislexia",
        context: "TFG · IRB / UdL · 2026 · Nota: 10/10",
        description:
          "App móvil clínica para la detección temprana del riesgo de dislexia en niños de 3–6 años mediante análisis del discurso oral. App Flutter + backend FastAPI + análisis morfosintáctico NLP + ML no supervisado. Proyecto de investigación en colaboración con el IRB. TFG calificado con un 10/10.",
        image_alt: "Niño usando una tableta",
      },
      neurosport: {
        title: "NeuroSport",
        context: "Personal · 2025",
        description:
          "App de predicción de riesgo de lesión y sobreentrenamiento para atletas de resistencia. App Android (Kotlin + Jetpack Compose) con arquitectura offline-first + FastAPI + modelo LSTM (RMSE 0,05) + LLM Ollama para recomendaciones personalizadas.",
        image_alt: "Atleta preparándose para correr en una pista",
      },
      fll: {
        title: "FLL Scoreboard",
        context: "Personal · 2024",
        description:
          "Marcador gamificado para equipos de la First LEGO League integrado con GitHub. Rastrea puntos por issues completadas y PRs, sistema de apuestas con moneda virtual 'Bricks', gráficos de evolución de puntuación y estadísticas semanales.",
        image_alt: "Niños construyendo un proyecto de robótica",
      },
    },
  },
  education: {
    title: "Formación",
    degree: "Grado en Ingeniería Informática",
    university: "Universitat de Lleida",
    period: "2022 – 2026",
    gpa: "Nota media final: 8,47 / 10",
    notable_title: "Calificaciones destacadas",
    subjects: [
      { name: "Trabajo de Fin de Grado (TFG) – NECODYS", grade: "10 – Excelente" },
      { name: "Inteligencia Artificial", grade: "10 – MH" },
      { name: "Prácticas en Empresa", grade: "10 – Excelente" },
      { name: "Arquitectura de Computadores", grade: "9,8 – MH" },
      { name: "Lenguajes, Autómatas y Gramáticas", grade: "9,7 – MH" },
      { name: "Plataformas de Computación en Red", grade: "9,5 – MH" },
      { name: "Arquitecturas de Software Empresarial", grade: "9,1 – MH" },
      { name: "Bases de Datos e Ingeniería del Software II", grade: "9,1 – MH" },
      { name: "Ingeniería del Software", grade: "9,0 – MH" },
    ],
    certifications: "Certificaciones",
    certs: [
      { name: "Cambridge B2 First Certificate", detail: "Inglés · B2" },
      { name: "AWS Cloud Foundations", detail: "Amazon Web Services" },
    ],
    languages_title: "Idiomas",
    languages: [
      { lang: "Catalán", level: "Nativo" },
      { lang: "Castellano", level: "Nativo" },
      { lang: "Inglés", level: "B2" },
    ],
  },
  skills: {
    title: "Habilidades",
    categories: {
      languages: "Lenguajes",
      aiml: "IA / Machine Learning",
      mobile: "Mobile",
      backend: "Backend & APIs",
      web: "Web",
      databases: "Bases de datos",
      infrastructure: "Infraestructura & Herramientas",
    },
  },
  contact: {
    title: "Contacto",
    subtitle: "¿Tienes un proyecto en mente o quieres hablar? Me encantaría escucharte.",
    response: "Normalmente respondo en menos de 24 horas.",
    name_label: "Nombre",
    name_placeholder: "Tu nombre",
    email_label: "Email",
    email_placeholder: "tu@email.com",
    message_label: "Mensaje",
    message_placeholder: "Cuéntame sobre tu proyecto u oportunidad…",
    send: "Enviar mensaje",
    sending: "Enviando…",
    success: "¡Mensaje enviado! Te responderé pronto.",
    error: "Algo salió mal. Inténtalo de nuevo o escríbeme directamente.",
  },
};

const ca: Dictionary = {
  meta: {
    title: "Pol Marsol — Software Developer · IA & Machine Learning",
    description:
      "Portfoli d'en Pol Marsol Torras, Enginyer Informàtic especialitzat en IA i Machine Learning: diagnòstic mèdic, detecció d'anomalies industrials i apps mòbils intel·ligents.",
    og_alt: "Pol Marsol — Software Developer, IA & Machine Learning",
  },
  a11y: {
    skip: "Salta al contingut",
    home: "Pol Marsol — torna a dalt",
    menu_open: "Obre el menú",
    menu_close: "Tanca el menú",
    language: "Idioma",
    new_tab: "(s'obre en una pestanya nova)",
    github: "GitHub",
    linkedin: "LinkedIn",
    email: "Correu electrònic",
    phone: "Telèfon",
  },
  nav: {
    about: "Sobre mi",
    experience: "Experiència",
    projects: "Projectes",
    education: "Formació",
    skills: "Habilitats",
    contact: "Contacte",
    chat: "Xat",
  },
  chat: {
    label: "Assistent IA",
    close: "Tanca",
    greeting: "Hola! Puc respondre preguntes sobre l'experiència, els projectes, la formació i les habilitats d'en Pol.",
    suggestions: ["En què treballa en Pol?", "Explica'm NECODYS", "Quines eines de ML fa servir?"],
    placeholder: "Pregunta sobre en Pol…",
    input_label: "La teva pregunta",
    send: "Envia",
    thinking: "Pensant…",
    error: "Alguna cosa ha fallat. Torna-ho a provar.",
    rate_limited: "Massa missatges. Espera un moment i torna-ho a provar.",
    daily_limit: "L'assistent ha arribat al seu límit diari. Pots escriure a en Pol a contact@polmarsol.me.",
    too_long: "Si us plau, fes la pregunta més curta.",
    disclaimer: "Respostes generades per IA, només sobre en Pol. Poden contenir errors.",
  },
  hero: {
    headlineLines: ["SOFTWARE DEVELOPER", "AI & MACHINE LEARNING"],
    location: "Igualada, Barcelona",
    cta_contact: "Contacta'm",
  },
  about: {
    title: "Sobre mi",
    available: "Obert a oportunitats",
    p1: "Soc graduat en Enginyeria Informàtica per la Universitat de Lleida, apassionat per aplicar la IA i el Machine Learning per resoldre problemes reals.",
    p2: "Vaig entrar a ENGISOFT com a estudiant en pràctiques l'octubre de 2025 i després em van contractar a mitja jornada fins al juny de 2026. Allà vaig desenvolupar models de ML per al diagnòstic clínic i la detecció d'anomalies industrials, desplegats en un dashboard web amb Flask i APIs REST per a inferència en temps real.",
    p3: "Com a TFG vaig desenvolupar NECODYS — una app mòbil clínica per a la detecció precoç del risc de dislèxia en infants de 3–6 anys, en col·laboració amb el grup de recerca IRB — qualificat amb un 10/10.",
    p4: "Busco oportunitats on la IA marqui la diferència.",
    photo_alt: "Retrat d'en Pol Marsol",
  },
  experience: {
    title: "Experiència",
    items: [
      {
        role: "Software Developer – IA & ML",
        company: "ENGISOFT Cloud Services",
        period: "Gen. 2026 – Juny 2026",
        type: "Mitja jornada",
        description: [
          "Contractat després de les pràctiques per continuar desenvolupant models de ML i IA per al diagnòstic mèdic i la detecció d'anomalies industrials.",
          "Proves de concepte de visió per computador en temps real per al control de qualitat industrial (PatoInspector, detecció d'anomalies en teixits).",
        ],
      },
      {
        role: "Software Developer en pràctiques – IA & ML",
        company: "ENGISOFT Cloud Services",
        period: "Oct. 2025 – Gen. 2026",
        type: "Pràctiques",
        description: [
          "Models de ML per al diagnòstic clínic de malalties pleurals amb explicabilitat (SHAP).",
          "Dashboard web clínic amb backend Flask i APIs REST per a inferència interactiva en temps real.",
        ],
      },
      {
        role: "Full Stack Developer",
        company: "BonÀrea",
        period: "Jul. 2024 – Ag. 2024",
        type: "Pràctiques",
        description: [
          "Desenvolupament complet (frontend HTML + backend Java) del mòdul de gestió de loteria per a la intranet corporativa de totes les botigues BonÀrea, incloent lògica de negoci i validacions.",
        ],
      },
    ],
  },
  projects: {
    title: "Projectes",
    featured: "Destacat",
    private_internship: "Privat (pràctiques)",
    private_repo: "Repositori privat",
    view_demo: "Demo en viu",
    view_code: "Veure codi",
    view_thesis: "Llegir la memòria (PDF)",
    real_photo: "Foto real",
    illustrative_photo: "Foto il·lustrativa",
    items: {
      patoinspector: {
        title: "PatoInspector",
        context: "ENGISOFT · Advanced Factories · 2026",
        description:
          "PoC de detecció d'anomalies cold-start en temps real per al control de qualitat industrial. Una webcam segmenta cada peça de la línia i PatchCore amb WideResNet50 preentrenada assenyala desviacions de la normalitat amb només 10 imatges de patets correctes i cap mostra defectuosa.",
        image_alt: LINKEDIN_PATO_ALT.ca,
      },
      pleural: {
        title: "Diagnòstic ML de Malalties en Líquid Pleural",
        context: "ENGISOFT · 2025",
        description:
          "Sistema de classificació multiclasse (Insuficiència Cardíaca, Càncer, Parapneumònic, Tuberculosi) sobre dades clíniques tabulars. XGBoost, LightGBM i CatBoost optimitzats amb Optuna. Explicabilitat clínica individual i global amb SHAP i arquitectura One-vs-Rest.",
        image_alt: "Metge examinant una radiografia de tòrax",
      },
      tissue: {
        title: "Detecció d'Anomalies en Teixits amb Autoencoders",
        context: "ENGISOFT · 2026",
        description:
          "Autoencoder convolucional U-Net per a detecció no supervisada de defectes en teixits industrials mitjançant mapes de calor basats en error de reconstrucció (MSE). Pipeline per patches amb data augmentation en GPU, inferència per sliding window.",
        image_alt: "Operaris inspeccionant teixits en una fàbrica",
      },
      necodys: {
        title: "NECODYS – Detecció Precoç de Dislèxia",
        context: "TFG · IRB / UdL · 2026 · Nota: 10/10",
        description:
          "App mòbil clínica per a la detecció precoç del risc de dislèxia en infants de 3–6 anys mitjançant l'anàlisi del discurs oral. App Flutter + backend FastAPI + anàlisi morfosintàctica NLP + ML no supervisat. Projecte de recerca en col·laboració amb l'IRB. TFG qualificat amb un 10/10.",
        image_alt: "Infant fent servir una tauleta",
      },
      neurosport: {
        title: "NeuroSport",
        context: "Personal · 2025",
        description:
          "App de predicció de risc de lesió i sobreentrenament per a atletes de resistència. App Android (Kotlin + Jetpack Compose) amb arquitectura offline-first + FastAPI + model LSTM (RMSE 0,05) + LLM Ollama per a recomanacions personalitzades.",
        image_alt: "Atleta preparant-se per córrer en una pista",
      },
      fll: {
        title: "FLL Scoreboard",
        context: "Personal · 2024",
        description:
          "Marcador gamificat per a equips de la First LEGO League integrat amb GitHub. Rastreja punts per issues completades i PRs, sistema d'apostes amb moneda virtual 'Bricks', gràfics d'evolució de puntuació i estadístiques setmanals.",
        image_alt: "Infants construint un projecte de robòtica",
      },
    },
  },
  education: {
    title: "Formació",
    degree: "Grau en Enginyeria Informàtica",
    university: "Universitat de Lleida",
    period: "2022 – 2026",
    gpa: "Nota mitjana final: 8,47 / 10",
    notable_title: "Qualificacions destacades",
    subjects: [
      { name: "Treball de Fi de Grau (TFG) – NECODYS", grade: "10 – Excel·lent" },
      { name: "Intel·ligència Artificial", grade: "10 – MH" },
      { name: "Pràctiques en Empresa", grade: "10 – Excel·lent" },
      { name: "Arquitectura de Computadors", grade: "9,8 – MH" },
      { name: "Llenguatges, Autòmats i Gramàtiques", grade: "9,7 – MH" },
      { name: "Plataformes de Computació en Xarxa", grade: "9,5 – MH" },
      { name: "Arquitectures de Software Empresarial", grade: "9,1 – MH" },
      { name: "Bases de Dades i Enginyeria del Software II", grade: "9,1 – MH" },
      { name: "Enginyeria del Software", grade: "9,0 – MH" },
    ],
    certifications: "Certificacions",
    certs: [
      { name: "Cambridge B2 First Certificate", detail: "Anglès · B2" },
      { name: "AWS Cloud Foundations", detail: "Amazon Web Services" },
    ],
    languages_title: "Idiomes",
    languages: [
      { lang: "Català", level: "Natiu" },
      { lang: "Castellà", level: "Natiu" },
      { lang: "Anglès", level: "B2" },
    ],
  },
  skills: {
    title: "Habilitats",
    categories: {
      languages: "Llenguatges",
      aiml: "IA / Machine Learning",
      mobile: "Mobile",
      backend: "Backend & APIs",
      web: "Web",
      databases: "Bases de dades",
      infrastructure: "Infraestructura & Eines",
    },
  },
  contact: {
    title: "Contacte",
    subtitle: "Tens un projecte en ment o vols parlar? M'encantaria escoltar-te.",
    response: "Normalment responc en menys de 24 hores.",
    name_label: "Nom",
    name_placeholder: "El teu nom",
    email_label: "Email",
    email_placeholder: "tu@email.com",
    message_label: "Missatge",
    message_placeholder: "Explica'm el teu projecte o oportunitat…",
    send: "Enviar missatge",
    sending: "Enviant…",
    success: "Missatge enviat! Et respondré aviat.",
    error: "Alguna cosa ha anat malament. Torna-ho a intentar o escriu-me directament.",
  },
};

export const translations: Record<Locale, Dictionary> = { en, es, ca };
