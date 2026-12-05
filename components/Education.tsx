const education = [
  {
    period: "2024 – 2027",
    degree: "Engineering Degree in Computer Engineering",
    detail: "Specialization in New Technologies and Security",
    place: "National Higher School of Engineers of Tunis (ENSIT)",
    bullets: ["Average: 14.63/20", "Rank: 2/58 (1st year), 8/50 (2nd year)"],
  },
  {
    period: "2022 – 2024",
    degree: "Preparatory Cycle Diploma in Physics-Chemistry (PC)",
    place: "Preparatory Institute for Engineering Studies of Tunis",
    bullets: ["National engineering entrance exam: ranked 195/1259"],
  },
];

const certifications = [
  {
    name: "Intro to AI Agents and Agentic AI",
    issuer: "365 Data Science",
    href: "https://learn.365datascience.com/certificates/CC-7AFCDABB67/",
  },
  {
    name: "AWS Academy Graduate: Machine Learning Foundations",
    issuer: "AWS Academy",
    href: "https://www.credly.com/badges/36ded52b-c13a-4fe1-8da1-ba3ebbff4389/linked_in_profile",
  },
];

const languages = ["English", "French", "Arabic"];

export default function Education() {
  return (
    <section className="experience" id="education">
      <div className="section-header">
        <p className="eyebrow">Background</p>
        <h2>Education</h2>
      </div>
      <ol className="timeline">
        {education.map((item) => (
          <li className="timeline-item" key={item.degree}>
            <div className="timeline-dot" />
            <span className="timeline-period">{item.period}</span>
            <h3>{item.degree}</h3>
            <p className="timeline-place">{item.place}</p>
            {item.detail && <p className="timeline-project">{item.detail}</p>}
            <ul className="timeline-bullets">
              {item.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>

      <div className="certs">
        <h3>Certifications</h3>
        <div className="certs-grid">
          {certifications.map((cert) => (
            <a className="cert-card glass" key={cert.name} href={cert.href} target="_blank" rel="noopener noreferrer">
              <span className="cert-name">{cert.name}</span>
              <span className="cert-issuer">{cert.issuer} ↗</span>
            </a>
          ))}
        </div>
        <h3>Languages</h3>
        <div className="project-tags">
          {languages.map((lang) => (
            <span className="project-tag" key={lang}>{lang}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
