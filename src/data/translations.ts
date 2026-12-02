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
    screenshot: string;
    illustrative_photo: string;
    items: Record<ProjectId, ProjectCopy>;
  };
  education: {
    title: string;
    degrees: { degree: string; university: string; period: string; badge: string; highlights: string[] }[];
    notable_title: string;
    subjects: { name: string; grade: string }[];
    awards_title: string;
    awards: { name: string; detail: string; date: string }[];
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

const en: Dictionary = {
  meta: {
    title: "Pol Marsol — AI Researcher · MSc in Artificial Intelligence",
    description:
      "Portfolio of Pol Marsol Torras, MSc student in Artificial Intelligence (UPC) working on machine learning for health, language and learning. Award-winning bachelor's thesis on early dyslexia screening with NLP and LLMs.",
    og_alt: "Pol Marsol — AI Researcher, Machine Learning for Health & Language",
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
    headlineLines: ["AI RESEARCHER / MSc STUDENT", "MACHINE LEARNING · HEALTH & LANGUAGE"],
    location: "Igualada, Barcelona",
    cta_contact: "Contact me",
  },
  about: {
    title: "About me",
    available: "Open to research opportunities",
    p1: "I'm an MSc student in Artificial Intelligence (MAI · UPC – UB – URV) with a background in applied machine learning for healthcare. I graduated in Computer Engineering at Universitat de Lleida ranked 1st in my cohort, with the Extraordinary Degree Award.",
    p2: "My bachelor's thesis, NECODYS — developed with the IRB research group, graded 10/10 and winner of the 1st TICAnoia Award for best thesis — screens early dyslexia risk from children's spoken language using NLP and large language models.",
    p3: "At ENGISOFT I started as an intern and was then hired as a developer, building clinical diagnosis and industrial anomaly detection models, including a real-time proof of concept showcased at Advanced Factories 2026.",
    p4: "I'm looking to do research at the intersection of machine learning, human language and learning.",
    photo_alt: "Portrait of Pol Marsol",
  },
  experience: {
    title: "Experience",
    items: [
      {
        role: "Software Developer – AI & ML",
        company: "ENGISOFT Cloud Services",
        period: "Oct 2025 – Jun 2026",
        type: "Internship → Hired",
        description: [
          "Joined as an intern and, after the internship, was hired as a developer (part-time) to keep working on the team's AI projects.",
          "ML and AI models applied to medical diagnosis and industrial anomaly detection.",
          "Clinical web dashboard with Flask backend and REST APIs for real-time interactive inference.",
          "Real-time anomaly detection PoC (PatchCore + WideResNet50) showcased at Advanced Factories 2026.",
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
    screenshot: "Screenshot",
    illustrative_photo: "Illustrative photo",
    items: {
      necodys: {
        title: "NECODYS – Early Dyslexia Risk Screening",
        context: "BSc Thesis · IRB / UdL · 2026 · 10/10 · 1st TICAnoia Award",
        description:
          "Prototype for early dyslexia risk screening from the spoken language of 4–5-year-old children, in Catalan. Flutter app + FastAPI backend with Whisper transcription, 20+ NLP metrics, LLM morphosyntactic profiling and an automatic 0–10 discourse score (Spearman ρ = 0.90 against the reference rating). Developed with the IRB research group.",
        image_alt: "Child using a tablet",
      },
      patoinspector: {
        title: "PatoInspector",
        context: "ENGISOFT · Showcased at Advanced Factories 2026",
        description:
          "Real-time cold-start anomaly detection for industrial quality control. A webcam segments each part on the line, then PatchCore with a pretrained WideResNet50 flags defects using only 10 healthy rubber-duck images and zero defect samples.",
        image_alt: "PatoInspector set-up: rubber ducks inside a light box, with the live anomaly-detection view on a monitor",
      },
      dronelab: {
        title: "Drone Planning Lab",
        context: "MSc in AI · 2026",
        description:
          "PDDL planning for an emergency drone fleet that inspects sites and delivers supplies under battery constraints. Interactive web lab to replay Fast Downward plans, run planners in the browser, edit maps and validate plans with VAL.",
        image_alt: "Drone Planning Lab: isometric city map with drones, charging pad, depot and hospital",
      },
      dilemma: {
        title: "The Dilemma Court",
        context: "MSc in AI · 2026 · Team project",
        description:
          "Genetic algorithm that evolves strategies for the iterated prisoner's dilemma, with an interactive visual companion — a courtroom that replays matches round by round — and three experiments on invasion, noise and tournaments.",
        image_alt: "The Dilemma Court: two strategies facing each other in an illustrated courtroom",
      },
      pleural: {
        title: "Disease Diagnosis from Pleural Fluid",
        context: "ENGISOFT · 2025",
        description:
          "Multiclass classification (Heart Failure, Cancer, Parapneumonic, Tuberculosis) on clinical tabular data. XGBoost, LightGBM and CatBoost optimised with Optuna; One-vs-Rest with 4 binary models; individual and global clinical explainability with SHAP.",
        image_alt: "Doctor examining a chest X-ray",
      },
      tissue: {
        title: "Tissue Anomaly Detection via Autoencoders",
        context: "ENGISOFT · 2026",
        description:
          "Convolutional U-Net autoencoder for unsupervised defect detection in industrial fabrics using reconstruction error heat maps (MSE). Patch pipeline with data augmentation on GPU, sliding window inference.",
        image_alt: "Workers inspecting textiles in a factory",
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
    degrees: [
      {
        degree: "MSc in Artificial Intelligence (MAI)",
        university: "UPC – UB – URV",
        period: "2026 – 2028",
        badge: "In progress",
        highlights: [
          "Coursework: Machine Learning, Computer Vision, Human Language Technologies, Multi-Agent Systems, Planning & Approximate Reasoning.",
        ],
      },
      {
        degree: "BSc in Computer Engineering",
        university: "Universitat de Lleida",
        period: "2022 – 2026",
        badge: "Final GPA: 8.47 / 10",
        highlights: ["Ranked 1st in cohort", "Extraordinary Degree Award (Premi Extraordinari)"],
      },
    ],
    notable_title: "Notable grades (BSc)",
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
    awards_title: "Awards & service",
    awards: [
      { name: "1st TICAnoia Award", detail: "Best Bachelor's Thesis in Computer Engineering, first edition — UdL, Igualada Campus", date: "Nov 2026" },
      { name: "Extraordinary Degree Award", detail: "Universitat de Lleida — ranked 1st in cohort", date: "" },
      { name: "Student Representative", detail: "Universitat de Lleida", date: "" },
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
      { lang: "English", level: "B2 · Upper-intermediate" },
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
    title: "Pol Marsol — AI Researcher · Máster en Inteligencia Artificial",
    description:
      "Portfolio de Pol Marsol Torras, estudiante del Máster en Inteligencia Artificial (UPC) centrado en machine learning para salud, lenguaje y aprendizaje. TFG premiado sobre detección temprana de dislexia con NLP y LLMs.",
    og_alt: "Pol Marsol — AI Researcher, Machine Learning para salud y lenguaje",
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
    headlineLines: ["AI RESEARCHER / MSc STUDENT", "MACHINE LEARNING · HEALTH & LANGUAGE"],
    location: "Igualada, Barcelona",
    cta_contact: "Contáctame",
  },
  about: {
    title: "Sobre mí",
    available: "Abierto a oportunidades de investigación",
    p1: "Soy estudiante del Máster en Inteligencia Artificial (MAI · UPC – UB – URV), con experiencia en machine learning aplicado a la salud. Me gradué en Ingeniería Informática en la Universitat de Lleida como número 1 de mi promoción, con el Premio Extraordinario de Grado.",
    p2: "Mi TFG, NECODYS — desarrollado con el grupo de investigación IRB, calificado con un 10/10 y ganador del 1r Premio TICAnoia al mejor TFG — detecta el riesgo temprano de dislexia a partir del lenguaje oral de los niños mediante NLP y grandes modelos de lenguaje.",
    p3: "En ENGISOFT empecé como estudiante en prácticas y después me contrataron como desarrollador, creando modelos de diagnóstico clínico y de detección de anomalías industriales, incluida una prueba de concepto en tiempo real presentada en Advanced Factories 2026.",
    p4: "Busco hacer investigación en la intersección entre el machine learning, el lenguaje humano y el aprendizaje.",
    photo_alt: "Retrato de Pol Marsol",
  },
  experience: {
    title: "Experiencia",
    items: [
      {
        role: "Software Developer – IA & ML",
        company: "ENGISOFT Cloud Services",
        period: "Oct. 2025 – Jun. 2026",
        type: "Prácticas → Contratado",
        description: [
          "Entré como estudiante en prácticas y, al terminarlas, me contrataron como desarrollador (media jornada) para seguir en los proyectos de IA del equipo.",
          "Modelos de ML e IA aplicados al diagnóstico médico y a la detección de anomalías industriales.",
          "Dashboard web clínico con backend Flask y APIs REST para inferencia interactiva en tiempo real.",
          "PoC de detección de anomalías en tiempo real (PatchCore + WideResNet50) presentada en Advanced Factories 2026.",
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
    screenshot: "Captura",
    illustrative_photo: "Foto ilustrativa",
    items: {
      necodys: {
        title: "NECODYS – Detección Temprana del Riesgo de Dislexia",
        context: "TFG · IRB / UdL · 2026 · 10/10 · 1r Premio TICAnoia",
        description:
          "Prototipo para la detección temprana del riesgo de dislexia a partir del lenguaje oral de niños de 4 a 5 años, en catalán. App Flutter + backend FastAPI con transcripción con Whisper, más de 20 métricas de NLP, perfilado morfosintáctico con LLM y una puntuación automática del discurso de 0 a 10 (ρ de Spearman = 0,90 frente a la valoración de referencia). Desarrollado con el grupo de investigación IRB.",
        image_alt: "Niño usando una tableta",
      },
      patoinspector: {
        title: "PatoInspector",
        context: "ENGISOFT · Presentado en Advanced Factories 2026",
        description:
          "Detección de anomalías cold-start en tiempo real para control de calidad industrial. Una webcam segmenta cada pieza de la línea y PatchCore con WideResNet50 preentrenada detecta defectos con solo 10 imágenes de patitos correctos y cero muestras defectuosas.",
        image_alt: "Montaje de PatoInspector: patitos de goma en una caja de luz con la detección de anomalías en directo en un monitor",
      },
      dronelab: {
        title: "Drone Planning Lab",
        context: "Máster en IA · 2026",
        description:
          "Planificación en PDDL para una flota de drones de emergencias que inspecciona zonas y reparte suministros con restricciones de batería. Laboratorio web interactivo para reproducir planes de Fast Downward, ejecutar planificadores en el navegador, editar mapas y validar planes con VAL.",
        image_alt: "Drone Planning Lab: mapa isométrico de una ciudad con drones, punto de carga, almacén y hospital",
      },
      dilemma: {
        title: "The Dilemma Court",
        context: "Máster en IA · 2026 · Proyecto en equipo",
        description:
          "Algoritmo genético que hace evolucionar estrategias para el dilema del prisionero iterado, con una web interactiva — un tribunal que reproduce las partidas ronda a ronda — y tres experimentos sobre invasión, ruido y torneos.",
        image_alt: "The Dilemma Court: dos estrategias enfrentadas en un tribunal ilustrado",
      },
      pleural: {
        title: "Diagnóstico de Enfermedades a partir del Líquido Pleural",
        context: "ENGISOFT · 2025",
        description:
          "Clasificación multiclase (Insuficiencia Cardíaca, Cáncer, Paraneumónico, Tuberculosis) sobre datos clínicos tabulares. XGBoost, LightGBM y CatBoost optimizados con Optuna; One-vs-Rest con 4 modelos binarios; explicabilidad clínica individual y global con SHAP.",
        image_alt: "Médico examinando una radiografía de tórax",
      },
      tissue: {
        title: "Detección de Anomalías en Tejidos con Autoencoders",
        context: "ENGISOFT · 2026",
        description:
          "Autoencoder convolucional U-Net para detección no supervisada de defectos en tejidos industriales mediante mapas de calor basados en error de reconstrucción (MSE). Pipeline por patches con data augmentation en GPU, inferencia por sliding window.",
        image_alt: "Operarios inspeccionando tejidos en una fábrica",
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
    degrees: [
      {
        degree: "Máster en Inteligencia Artificial (MAI)",
        university: "UPC – UB – URV",
        period: "2026 – 2028",
        badge: "En curso",
        highlights: [
          "Asignaturas: Machine Learning, Visión por Computador, Tecnologías del Lenguaje Humano, Sistemas Multiagente, Planificación y Razonamiento Aproximado.",
        ],
      },
      {
        degree: "Grado en Ingeniería Informática",
        university: "Universitat de Lleida",
        period: "2022 – 2026",
        badge: "Nota media final: 8,47 / 10",
        highlights: ["Número 1 de la promoción", "Premio Extraordinario de Grado"],
      },
    ],
    notable_title: "Calificaciones destacadas (grado)",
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
    awards_title: "Premios y representación",
    awards: [
      { name: "1r Premio TICAnoia", detail: "Mejor Trabajo de Fin de Grado en Ingeniería Informática, primera edición — UdL, Campus de Igualada", date: "Nov. 2026" },
      { name: "Premio Extraordinario de Grado", detail: "Universitat de Lleida — número 1 de la promoción", date: "" },
      { name: "Representante de estudiantes", detail: "Universitat de Lleida", date: "" },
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
      { lang: "Inglés", level: "B2 · Intermedio alto" },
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
    title: "Pol Marsol — AI Researcher · Màster en Intel·ligència Artificial",
    description:
      "Portfoli d'en Pol Marsol Torras, estudiant del Màster en Intel·ligència Artificial (UPC) centrat en machine learning per a la salut, el llenguatge i l'aprenentatge. TFG premiat sobre detecció precoç de dislèxia amb NLP i LLMs.",
    og_alt: "Pol Marsol — AI Researcher, Machine Learning per a la salut i el llenguatge",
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
    headlineLines: ["AI RESEARCHER / MSc STUDENT", "MACHINE LEARNING · HEALTH & LANGUAGE"],
    location: "Igualada, Barcelona",
    cta_contact: "Contacta'm",
  },
  about: {
    title: "Sobre mi",
    available: "Obert a oportunitats de recerca",
    p1: "Soc estudiant del Màster en Intel·ligència Artificial (MAI · UPC – UB – URV), amb experiència en machine learning aplicat a la salut. Em vaig graduar en Enginyeria Informàtica a la Universitat de Lleida com a número 1 de la promoció, amb el Premi Extraordinari de Grau.",
    p2: "El meu TFG, NECODYS — desenvolupat amb el grup de recerca IRB, qualificat amb un 10/10 i guanyador del 1r Premi TICAnoia al millor TFG — detecta el risc precoç de dislèxia a partir del llenguatge oral dels infants mitjançant NLP i grans models de llenguatge.",
    p3: "A ENGISOFT vaig començar com a estudiant en pràctiques i després em van contractar com a desenvolupador, creant models de diagnòstic clínic i de detecció d'anomalies industrials, inclosa una prova de concepte en temps real presentada a Advanced Factories 2026.",
    p4: "Busco fer recerca a la intersecció entre el machine learning, el llenguatge humà i l'aprenentatge.",
    photo_alt: "Retrat d'en Pol Marsol",
  },
  experience: {
    title: "Experiència",
    items: [
      {
        role: "Software Developer – IA & ML",
        company: "ENGISOFT Cloud Services",
        period: "Oct. 2025 – Juny 2026",
        type: "Pràctiques → Contractat",
        description: [
          "Vaig entrar com a estudiant en pràctiques i, en acabar-les, em van contractar com a desenvolupador (mitja jornada) per continuar als projectes d'IA de l'equip.",
          "Models de ML i IA aplicats al diagnòstic mèdic i a la detecció d'anomalies industrials.",
          "Dashboard web clínic amb backend Flask i APIs REST per a inferència interactiva en temps real.",
          "PoC de detecció d'anomalies en temps real (PatchCore + WideResNet50) presentada a Advanced Factories 2026.",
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
    screenshot: "Captura",
    illustrative_photo: "Foto il·lustrativa",
    items: {
      necodys: {
        title: "NECODYS – Detecció Precoç del Risc de Dislèxia",
        context: "TFG · IRB / UdL · 2026 · 10/10 · 1r Premi TICAnoia",
        description:
          "Prototip per a la detecció precoç del risc de dislèxia a partir del llenguatge oral d'infants de 4 a 5 anys, en català. App Flutter + backend FastAPI amb transcripció amb Whisper, més de 20 mètriques de NLP, perfilat morfosintàctic amb LLM i una puntuació automàtica del discurs de 0 a 10 (ρ de Spearman = 0,90 respecte a la valoració de referència). Desenvolupat amb el grup de recerca IRB.",
        image_alt: "Infant fent servir una tauleta",
      },
      patoinspector: {
        title: "PatoInspector",
        context: "ENGISOFT · Presentat a Advanced Factories 2026",
        description:
          "Detecció d'anomalies cold-start en temps real per al control de qualitat industrial. Una webcam segmenta cada peça de la línia i PatchCore amb WideResNet50 preentrenada detecta defectes amb només 10 imatges de patets correctes i cap mostra defectuosa.",
        image_alt: "Muntatge de PatoInspector: patets de goma dins d'una caixa de llum amb la detecció d'anomalies en directe en un monitor",
      },
      dronelab: {
        title: "Drone Planning Lab",
        context: "Màster en IA · 2026",
        description:
          "Planificació en PDDL per a una flota de drons d'emergències que inspecciona zones i reparteix subministraments amb restriccions de bateria. Laboratori web interactiu per reproduir plans de Fast Downward, executar planificadors al navegador, editar mapes i validar plans amb VAL.",
        image_alt: "Drone Planning Lab: mapa isomètric d'una ciutat amb drons, punt de càrrega, magatzem i hospital",
      },
      dilemma: {
        title: "The Dilemma Court",
        context: "Màster en IA · 2026 · Projecte en equip",
        description:
          "Algorisme genètic que fa evolucionar estratègies per al dilema del presoner iterat, amb una web interactiva — un tribunal que reprodueix les partides ronda a ronda — i tres experiments sobre invasió, soroll i tornejos.",
        image_alt: "The Dilemma Court: dues estratègies enfrontades en un tribunal il·lustrat",
      },
      pleural: {
        title: "Diagnòstic de Malalties a partir del Líquid Pleural",
        context: "ENGISOFT · 2025",
        description:
          "Classificació multiclasse (Insuficiència Cardíaca, Càncer, Parapneumònic, Tuberculosi) sobre dades clíniques tabulars. XGBoost, LightGBM i CatBoost optimitzats amb Optuna; One-vs-Rest amb 4 models binaris; explicabilitat clínica individual i global amb SHAP.",
        image_alt: "Metge examinant una radiografia de tòrax",
      },
      tissue: {
        title: "Detecció d'Anomalies en Teixits amb Autoencoders",
        context: "ENGISOFT · 2026",
        description:
          "Autoencoder convolucional U-Net per a detecció no supervisada de defectes en teixits industrials mitjançant mapes de calor basats en error de reconstrucció (MSE). Pipeline per patches amb data augmentation en GPU, inferència per sliding window.",
        image_alt: "Operaris inspeccionant teixits en una fàbrica",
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
    degrees: [
      {
        degree: "Màster en Intel·ligència Artificial (MAI)",
        university: "UPC – UB – URV",
        period: "2026 – 2028",
        badge: "En curs",
        highlights: [
          "Assignatures: Machine Learning, Visió per Computador, Tecnologies del Llenguatge Humà, Sistemes Multiagent, Planificació i Raonament Aproximat.",
        ],
      },
      {
        degree: "Grau en Enginyeria Informàtica",
        university: "Universitat de Lleida",
        period: "2022 – 2026",
        badge: "Nota mitjana final: 8,47 / 10",
        highlights: ["Número 1 de la promoció", "Premi Extraordinari de Grau"],
      },
    ],
    notable_title: "Qualificacions destacades (grau)",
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
    awards_title: "Premis i representació",
    awards: [
      { name: "1r Premi TICAnoia", detail: "Millor Treball de Fi de Grau en Enginyeria Informàtica, primera edició — UdL, Campus d'Igualada", date: "Nov. 2026" },
      { name: "Premi Extraordinari de Grau", detail: "Universitat de Lleida — número 1 de la promoció", date: "" },
      { name: "Representant d'estudiants", detail: "Universitat de Lleida", date: "" },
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
      { lang: "Anglès", level: "B2 · Intermedi alt" },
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
