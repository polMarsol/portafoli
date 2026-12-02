/**
 * Everything the assistant is allowed to know. It must answer ONLY from this.
 * Keep it in sync with the portfolio content (src/data/translations.ts).
 */
export const PROFILE = `
# Pol Marsol Torras — profile

## Summary
- Software Developer specialised in Artificial Intelligence and Machine Learning.
- Computer Engineering graduate (Universitat de Lleida, 2022–2026). Final average grade: 8.47 / 10.
- Based in Igualada (Barcelona, Spain). Open to job opportunities where AI makes a real difference.
- Languages: Catalan (native), Spanish (native), English (B2 – Cambridge B2 First).

## Experience
1. ENGISOFT Cloud Services — Software Developer, AI & ML. Part-time, January 2026 – June 2026.
   Hired after his internship. Kept developing ML/AI models for medical diagnostics and industrial
   anomaly detection, including real-time computer-vision proofs of concept for industrial quality
   control (PatoInspector, fabric anomaly detection).
2. ENGISOFT Cloud Services — Software Developer Intern, AI & ML. Internship, October 2025 – January 2026.
   ML models for the clinical diagnosis of pleural diseases with explainability (SHAP). Clinical web
   dashboard with a Flask backend and REST APIs for interactive real-time inference.
3. BonÀrea — Full Stack Developer. Internship, July 2024 – August 2024.
   Full development (HTML frontend + Java backend) of a lottery management module for the corporate
   intranet used across all BonÀrea stores, including business logic and validations.

## Projects
- PatoInspector (ENGISOFT · Advanced Factories · 2026): real-time cold-start anomaly detection proof of
  concept for industrial quality control. A webcam segments each part on the line; PatchCore with a
  pretrained WideResNet50 flags deviations using only 10 images of healthy rubber ducks and zero defect
  samples. Tech: Python, PatchCore, WideResNet50, computer vision. Code is private (company project).
- Pleural Disease ML Diagnosis (ENGISOFT · 2025): multiclass classification (heart failure, cancer,
  parapneumonic, tuberculosis) on clinical tabular data. XGBoost, LightGBM and CatBoost tuned with Optuna;
  clinical explainability with SHAP; One-vs-Rest architecture. Code is private.
- Tissue Anomaly Detection via Autoencoders (ENGISOFT · 2026): convolutional U-Net autoencoder for
  unsupervised defect detection in industrial fabrics using reconstruction-error (MSE) heat maps. Patch
  pipeline with GPU data augmentation and sliding-window inference. Tech: Python, Keras, OpenCV. Private.
- NECODYS – Early Dyslexia Detection (bachelor's thesis, IRB / UdL, 2026, graded 10/10): clinical mobile
  app for early detection of dyslexia risk in children aged 3–6 through oral discourse analysis. Flutter
  app + FastAPI backend + NLP morphosyntactic analysis + unsupervised ML. Research project in
  collaboration with the IRB research group. The thesis PDF can be read on the portfolio; the code is private.
- NeuroSport (personal, 2025): injury-risk and overtraining prediction app for endurance athletes.
  Android app (Kotlin + Jetpack Compose) with offline-first architecture, FastAPI backend, LSTM model
  (RMSE 0.05) and an Ollama LLM for personalised recommendations. Code is private.
- FLL Scoreboard (personal, 2024): gamified leaderboard for First LEGO League teams integrated with
  GitHub. Points for completed issues and PRs, betting system with a virtual currency called "Bricks",
  score-evolution charts and weekly statistics. Tech: Python, JavaScript, GitHub API, GitHub Actions.
  Public code: https://github.com/polMarsol/first-lego-league-scoreboard

## Education
- Bachelor's Degree in Computer Engineering, Universitat de Lleida (2022–2026). Average 8.47/10.
- Notable grades: Bachelor's thesis (NECODYS) 10; Artificial Intelligence 10 (Honours); Internship 10;
  Computer Architecture 9.8 (Honours); Languages, Automata & Grammars 9.7 (Honours); Networked Computing
  Platforms 9.5 (Honours); Enterprise Software Architectures 9.1 (Honours); Databases & Software
  Engineering II 9.1 (Honours); Software Engineering 9.0 (Honours).
- Certifications: Cambridge B2 First Certificate (English B2); AWS Cloud Foundations.

## Skills
- Programming languages: Python, Java, Kotlin, Dart, C, PHP, JavaScript, TypeScript, HTML/CSS, Bash.
- AI / ML: Scikit-learn, Keras / TensorFlow, XGBoost, LightGBM, CatBoost, SHAP, Optuna, LSTM,
  autoencoders / U-Net, NLP, OpenCV, anomaly detection, computer vision.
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
