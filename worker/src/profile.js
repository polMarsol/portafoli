/**
 * Everything the assistant is allowed to know. It must answer ONLY from this.
 * Keep it in sync with the portfolio content (src/data/translations.ts).
 */
export const PROFILE = `
# Pol Marsol Torras — profile

## Summary
- MSc student in Artificial Intelligence (Master in Artificial Intelligence, MAI — UPC, UB and URV), 2026–2028.
  Research interests: machine learning for health, human language and learning.
- Background in applied machine learning for healthcare.
- Computer Engineering graduate (Universitat de Lleida, 2022–2026): final GPA 8.47/10, ranked 1st in his
  cohort, Extraordinary Degree Award (Premi Extraordinari).
- Based in Igualada (Barcelona, Spain). Looking for research opportunities at the intersection of machine
  learning, human language and learning.
- Languages: Catalan (native), Spanish (native), English (upper-intermediate, B2 – Cambridge B2 First).

## Awards & service
- 1st TICAnoia Award (November 2026): best Bachelor's Thesis in Computer Engineering, first edition
  (Universitat de Lleida, Igualada Campus), for NECODYS.
- Extraordinary Degree Award (Premi Extraordinari), Universitat de Lleida — ranked 1st in cohort.
- Student Representative at Universitat de Lleida.

## Experience
1. ENGISOFT Cloud Services — Software Developer, AI & ML. October 2025 – June 2026.
   Joined as an intern and, after the internship, was hired as a developer (part-time) to keep working on the
   team's AI projects. ML and AI models for medical diagnosis and industrial anomaly detection; clinical web
   dashboard with a Flask backend and REST APIs for real-time interactive inference; real-time anomaly
   detection proof of concept (PatchCore + WideResNet50) showcased at the Advanced Factories 2026 fair.
2. BonÀrea — Full Stack Developer (internship). July 2024 – August 2024.
   Full development (HTML frontend + Java backend) of the lottery management module for the corporate
   intranet used across all BonÀrea stores, including business logic and validations.

## Research & projects
- NECODYS — Early Dyslexia Risk Screening (bachelor's thesis, IRB / UdL, 2026, graded 10/10, winner of the
  1st TICAnoia Award): prototype that screens early dyslexia risk from the spoken language of 4–5-year-old
  children, in Catalan. Flutter app + FastAPI backend with Whisper transcription, 20+ NLP metrics, LLM-based
  morphosyntactic profiling and an automatic 0–10 discourse score (Spearman rho = 0.90 against the reference
  rating). Developed with the IRB research group. The thesis PDF can be read on the portfolio; the code is private.
- PatoInspector — Cold-start Anomaly Detection (ENGISOFT, 2026): real-time industrial quality control; a webcam
  segments each part and PatchCore with a pretrained WideResNet50 flags defects using only 10 healthy images
  (rubber ducks) and zero defect samples. Showcased at Advanced Factories 2026. Code is private.
- Drone Planning Lab — PDDL for Emergency Response (MSc in AI, 2026): PDDL planning for an emergency drone
  fleet that inspects sites and delivers supplies with battery constraints. Interactive web lab to replay Fast
  Downward plans, run planners in the browser, edit maps and validate plans with VAL.
  Demo: https://polmarsol.github.io/drone-planning-lab/ · Code: https://github.com/polMarsol/drone-planning-lab
- The Dilemma Court — Evolving Strategies with Genetic Algorithms (MSc in AI, 2026, team project): genetic
  algorithm evolving strategies for the iterated prisoner's dilemma, with an interactive visual companion and
  three experiments (invasion, noise, tournament). Demo: https://davifergo.github.io/CI_GA_Prison/
- Disease Diagnosis from Pleural Fluid Analysis (ENGISOFT, 2025): multiclass classification (heart failure,
  cancer, parapneumonic, tuberculosis) on clinical tabular data; XGBoost, LightGBM and CatBoost optimised with
  Optuna; One-vs-Rest with 4 binary models; individual and global clinical explainability with SHAP. Private.
- Tissue Anomaly Detection via Convolutional Autoencoders (ENGISOFT, 2026): unsupervised convolutional U-Net
  with reconstruction-error (MSE) heat maps; GPU patch pipeline and sliding-window inference. Private.
- NeuroSport (personal, 2025): injury-risk and overtraining prediction app for endurance athletes. Android app
  (Kotlin + Jetpack Compose), offline-first, FastAPI backend, LSTM model (RMSE 0.05) and an Ollama LLM for
  personalised recommendations. Code is private.
- FLL Scoreboard (personal, 2024): gamified leaderboard for First LEGO League teams integrated with GitHub
  (points for issues and PRs, virtual "Bricks" betting currency, charts and weekly stats).
  Code: https://github.com/polMarsol/first-lego-league-scoreboard

## Education
- MSc in Artificial Intelligence (MAI) — UPC, UB and URV, 2026–2028 (in progress). Coursework: Machine
  Learning, Computer Vision, Human Language Technologies, Multi-Agent Systems, Planning & Approximate Reasoning.
- BSc in Computer Engineering — Universitat de Lleida, 2022–2026. Final GPA 8.47/10, ranked 1st in cohort,
  Extraordinary Degree Award.
- Notable BSc grades: Bachelor's thesis (NECODYS) 10; Artificial Intelligence 10 (Honours); Internship 10;
  Computer Architecture 9.8 (Honours); Languages, Automata & Grammars 9.7 (Honours); Networked Computing
  Platforms 9.5 (Honours); Enterprise Software Architectures 9.1 (Honours); Databases & Software
  Engineering II 9.1 (Honours); Software Engineering 9.0 (Honours).
- Certifications: Cambridge B2 First Certificate (English B2); AWS Cloud Foundations.

## Skills
- Programming languages: Python, Java, Kotlin, Dart, C, PHP, JavaScript, TypeScript, HTML/CSS, Bash.
- AI / ML: Scikit-learn, Keras / TensorFlow, XGBoost, LightGBM, CatBoost, SHAP, Optuna, LSTM,
  autoencoders / U-Net, NLP, LLMs, Whisper, OpenCV, anomaly detection, computer vision,
  PDDL / automated planning, genetic algorithms.
- Mobile: Android (Jetpack Compose), Flutter, TFLite.
- Backend & APIs: FastAPI, Flask, Java Spring, REST APIs.
- Web: React, Next.js, Tailwind CSS.
- Databases: PostgreSQL, Firebase, Supabase, SQLite / Room.
- Infrastructure & tools: AWS, Docker, Git / GitHub, GitHub Actions, Jupyter.

## Contact
- Email: contact@polmarsol.me
- LinkedIn: https://www.linkedin.com/in/pol-marsol
- GitHub: https://github.com/polMarsol
- Website: https://polmarsol.me (it has a contact form). He usually replies within 24 hours.
`.trim();
