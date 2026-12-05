const timeline = [
  {
    period: "Jul 2026 – Aug 2026",
    role: "AI Engineering Intern",
    place: "Talan Tunisia",
    project: "Ad'Ministral: intelligent administrative assistant serving citizens",
    bullets: [
      "Co-built a secure citizen portal: personalized checklist of required documents and case tracking.",
      "Developed a RAG assistant over regulatory texts (LangGraph agent, hybrid BM25 + Qdrant search) and compared 4 LLMs on domain-specific questions.",
      "Implemented a local document analysis pipeline (Tesseract OCR, Mistral via Ollama) detecting inconsistencies between declared profiles and submitted documents.",
    ],
    tools: ["Python", "LangGraph", "Qdrant", "Mistral", "Ollama", "Tesseract", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker", "Git", "Jira"],
  },
  {
    period: "Jun 2025 – Jul 2025",
    role: "Web Development Intern",
    place: "COFICAB TN Corporate",
    project: "MDM COFICAB: mobile equipment management",
    bullets: [
      "Delivered a full-stack web application for requesting smartphones and mobile plans, tailored to each employee's category.",
      "Built an admin back-office: request approval or rejection and a statistics dashboard.",
    ],
    tools: ["React", "Node.js", "Express", "MySQL"],
  },
];

export default function Experience() {
  return (
    <section className="experience" id="experience">
      <div className="section-header">
        <p className="eyebrow">My journey</p>
        <h2>Experience</h2>
      </div>
      <ol className="timeline">
        {timeline.map((item) => (
          <li className="timeline-item" key={item.place}>
            <div className="timeline-dot" />
            <span className="timeline-period">{item.period}</span>
            <h3>{item.role}</h3>
            <p className="timeline-place">{item.place}</p>
            {item.project && <p className="timeline-project">{item.project}</p>}
            <ul className="timeline-bullets">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className="project-tags timeline-tools">
              {item.tools.map((tool) => (
                <span className="project-tag" key={tool}>{tool}</span>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
