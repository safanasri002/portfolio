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

type Skill = { name: string; Icon?: ComponentType<{ color?: string; size?: number; title?: string }>; color: string };

const categories: { title: string; skills: Skill[] }[] = [
  {
    title: "LLMs & Generative AI",
    skills: [
      { name: "RAG", color: "#22D3EE" },
      { name: "Hybrid search", color: "#22D3EE" },
      { name: "Fine-tuning (QLoRA)", color: "#7C5CFF" },
      { name: "LangGraph", Icon: SiLanggraph, color: "#7C5CFF" },
      { name: "Multi-agent systems", color: "#7C5CFF" },
      { name: "Guardrails", color: "#34D399" },
      { name: "OCR", color: "#F59E0B" },
    ],
  },
  {
    title: "Machine Learning & Deep Learning",
    skills: [
      { name: "scikit-learn", Icon: SiScikitlearn, color: "#F7931E" },
      { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
      { name: "Hugging Face", Icon: SiHuggingface, color: "#FFD21E" },
      { name: "CNN", color: "#7C5CFF" },
      { name: "LSTM", color: "#7C5CFF" },
      { name: "ARIMA/SARIMA", color: "#22D3EE" },
    ],
  },
  {
    title: "Data & Databases",
    skills: [
      { name: "SQL", color: "#4169E1" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "Redis", Icon: SiRedis, color: "#DC382D" },
      { name: "Qdrant", color: "#DC244C" },
      { name: "Neo4j", Icon: SiNeo4j, color: "#4581C3" },
    ],
  },
  {
    title: "MLOps & Deployment",
    skills: [
      { name: "MLflow", Icon: SiMlflow, color: "#0194E2" },
      { name: "ONNX", Icon: SiOnnx, color: "#9AA3B2" },
      { name: "Docker", Icon: SiDocker, color: "#2496ED" },
      { name: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
      { name: "Prometheus", Icon: SiPrometheus, color: "#E6522C" },
      { name: "Grafana", Icon: SiGrafana, color: "#F46800" },
      { name: "Pytest", Icon: SiPytest, color: "#0A9EDC" },
    ],
  },
  {
    title: "Development",
    skills: [
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "Java", Icon: SiOpenjdk, color: "#5382A1" },
      { name: "C++", Icon: SiCplusplus, color: "#00599C" },
      { name: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
      { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
      { name: "Flask", Icon: SiFlask, color: "#9AA3B2" },
      { name: "Spring Boot", Icon: SiSpringboot, color: "#6DB33F" },
      { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
      { name: "Angular", Icon: SiAngular, color: "#DD0031" },
      { name: "Git", Icon: SiGit, color: "#F03C2E" },
    ],
  },
  {
    title: "Soft skills",
    skills: [
      { name: "Teamwork (Agile, Jira)", Icon: SiJira, color: "#2684FF" },
      { name: "Communication", color: "#34D399" },
      { name: "Organization", color: "#F59E0B" },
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
              {category.skills.map(({ name, Icon, color }) => (
                <span
                  className="skill-badge"
                  key={name}
                  style={{ "--badge-color": color } as React.CSSProperties}
                >
                  {Icon ? <Icon color={color} size={16} title={name} /> : <span className="skill-dot" />}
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
