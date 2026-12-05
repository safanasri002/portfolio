type Project = {
  title: string;
  desc: string;
  repo: string;
  demo: string;
  tags: string[];
  icon: React.ReactNode;
  inProgress?: boolean;
};

const projects: Project[] = [
  {
    title: "CardioAgent-Ops",
    desc: "Microservices platform for cardio-acoustic analysis. Compared 5 heart sound classifiers (Decision Tree, SVM, CNN, ResNet, Transformer-CNN) tracked with MLflow and exported to ONNX; fine-tuned Qwen2.5-7B with QLoRA inside a LangGraph multi-agent system with RAG on Qdrant, secured by guardrails (Pydantic validation, personal data masking). Dockerized FastAPI API with Redis caching, Pytest, GitHub Actions CI and Prometheus/Grafana monitoring.",
    repo: "#",
    demo: "#",
    inProgress: true,
    tags: ["PyTorch", "MLflow", "ONNX", "Qwen2.5-7B", "QLoRA", "LangGraph", "Qdrant", "FastAPI", "Redis", "Docker", "Prometheus", "Grafana"],
    icon: (
      <>
        <path d="M2 12h4l1.5-3 3 7 2.5-9 2 5h7" />
        <circle cx="19" cy="12" r="1.2" />
      </>
    ),
  },
  {
    title: "Savvily",
    desc: "Intelligent personal finance assistant: expense tracking, savings goals and a prioritized wishlist. Monthly expense forecasting per category with ARIMA, SARIMA and LSTM, benchmarked against naive baselines via rolling-origin backtesting (MAE, sMAPE) with prediction intervals. Financial coaching assistant on Qwen2.5-7B with tool calling (SQL, financial calculations) and GraphRAG on Neo4j, evaluated on 30+ questions against standard RAG.",
    repo: "#",
    demo: "#",
    inProgress: true,
    tags: ["Python", "FastAPI", "Angular", "PostgreSQL", "ARIMA/SARIMA", "LSTM", "Qwen2.5-7B", "GraphRAG", "Neo4j"],
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v10M15 9.8c0-1.3-1.3-2.3-3-2.3s-3 .9-3 2.1c0 2.8 6 1.3 6 4.1 0 1.2-1.3 2.1-3 2.1s-3-1-3-2.3" />
      </>
    ),
  },
  {
    title: "Intelligent Banking Platform: Fraud Detection",
    desc: "Decision Tree and Random Forest fraud detection models trained following CRISP-ML, handling class imbalance (class weighting), evaluated on precision, recall and PR-AUC, with a decision threshold tuned to prioritize recall, and served as a Flask REST microservice. Full-stack platform with a customer area (OTP-secured transfers, Redis cache) and an admin console (transaction monitoring, review of flagged transactions).",
    repo: "#",
    demo: "https://drive.google.com/file/d/1bllB9urEgZE-cQ8uLF4EghuAB1ZOkQpf/view?usp=sharing",
    tags: ["Python", "scikit-learn", "Flask", "Java", "Spring Boot", "Angular", "PostgreSQL", "Redis"],
    icon: <path d="M3 21h18M4 21V10M20 21V10M2 10l10-6 10 6M6 21v-6M10 21v-6M14 21v-6M18 21v-6" />,
  },
  {
    title: "Pharmacy Management Desktop App",
    desc: "MVC-structured desktop application for managing medications, customers, and purchase transactions, backed by a normalized MySQL database. Java, JavaFX, MySQL.",
    repo: "https://github.com/safanasri002/Pharmacy-Management-Desktop-Application",
    demo: "https://drive.google.com/drive/u/0/folders/1gv7Vvm_AKBUnRjXxttYNbmdbB5YDN4gh",
    tags: ["Java", "JavaFX", "MySQL"],
    icon: (
      <>
        <rect x="4" y="9" width="16" height="6" rx="3" />
        <path d="M12 9v6" />
      </>
    ),
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="section-header">
        <p className="eyebrow">Selected work</p>
        <h2>Projects</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card glass" key={project.title}>
            <div className="project-top">
              <div className="project-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  {project.icon}
                </svg>
              </div>
              <h3>{project.title}</h3>
              {project.inProgress && <span className="status-badge">In progress</span>}
            </div>
            <p className="desc">{project.desc}</p>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span className="project-tag" key={tag}>{tag}</span>
              ))}
            </div>
            <div className="project-links">
              <a
                href={project.repo}
                target={project.repo.startsWith("http") ? "_blank" : undefined}
                rel={project.repo.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                Repo
              </a>
              <a
                href={project.demo}
                target={project.demo.startsWith("http") ? "_blank" : undefined}
                rel={project.demo.startsWith("http") ? "noopener noreferrer" : undefined}
              >
                Live demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
