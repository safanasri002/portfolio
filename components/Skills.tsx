import {
  SiPython,
  SiOpenjdk,
  SiCplusplus,
  SiTypescript,
  SiAngular,
  SiReact,
  SiNodedotjs,
  SiFastapi,
  SiFlask,
  SiSpringboot,
  SiScikitlearn,
  SiPytorch,
  SiHuggingface,
  SiLanggraph,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiMlflow,
  SiOnnx,
  SiPrometheus,
  SiGrafana,
  SiPytest,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiNeo4j,
  SiJira,
} from "@icons-pack/react-simple-icons";
import type { ComponentType } from "react";

type Skill = { name: string; Icon?: ComponentType<{ color?: string; size?: number; title?: string }> };

const categories: { title: string; skills: Skill[] }[] = [
  {
    title: "LLMs & Generative AI",
    skills: [
      { name: "RAG" },
      { name: "Hybrid search" },
      { name: "Fine-tuning (QLoRA)" },
      { name: "LangGraph", Icon: SiLanggraph },
      { name: "Multi-agent systems" },
      { name: "Guardrails" },
      { name: "OCR" },
    ],
  },
  {
    title: "Machine Learning & Deep Learning",
    skills: [
      { name: "scikit-learn", Icon: SiScikitlearn },
      { name: "PyTorch", Icon: SiPytorch },
      { name: "Hugging Face", Icon: SiHuggingface },
      { name: "CNN" },
      { name: "LSTM" },
      { name: "ARIMA/SARIMA" },
    ],
  },
  {
    title: "Data & Databases",
    skills: [
      { name: "SQL" },
      { name: "PostgreSQL", Icon: SiPostgresql },
      { name: "MySQL", Icon: SiMysql },
      { name: "Redis", Icon: SiRedis },
      { name: "Qdrant" },
      { name: "Neo4j", Icon: SiNeo4j },
    ],
  },
  {
    title: "MLOps & Deployment",
    skills: [
      { name: "MLflow", Icon: SiMlflow },
      { name: "ONNX", Icon: SiOnnx },
      { name: "Docker", Icon: SiDocker },
      { name: "GitHub Actions", Icon: SiGithubactions },
      { name: "Prometheus", Icon: SiPrometheus },
      { name: "Grafana", Icon: SiGrafana },
      { name: "Pytest", Icon: SiPytest },
    ],
  },
  {
    title: "Development",
    skills: [
      { name: "Python", Icon: SiPython },
      { name: "Java", Icon: SiOpenjdk },
      { name: "C++", Icon: SiCplusplus },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "FastAPI", Icon: SiFastapi },
      { name: "Flask", Icon: SiFlask },
      { name: "Spring Boot", Icon: SiSpringboot },
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "React", Icon: SiReact },
      { name: "Angular", Icon: SiAngular },
      { name: "Git", Icon: SiGit },
    ],
  },
  {
    title: "Soft skills",
    skills: [
      { name: "Teamwork (Agile, Jira)", Icon: SiJira },
      { name: "Communication" },
      { name: "Organization" },
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section-header">
        <p className="eyebrow">What I work with</p>
        <h2>Skills</h2>
      </div>
      <div className="skills-grid">
        {categories.map((category) => (
          <div className="skill-card glass" key={category.title}>
            <h3>{category.title}</h3>
            <div className="skill-badges">
              {category.skills.map(({ name, Icon }) => (
                <span className="skill-badge" key={name}>
                  {Icon && <Icon color="currentColor" size={14} title={name} />}
                  {name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
