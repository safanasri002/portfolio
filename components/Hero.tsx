import Socials from "./Socials";

const focusAreas = ["LLMs & Generative AI", "Machine Learning", "MLOps", "Data"];

export default function Hero() {
  return (
    <section className="hero-wrap" id="home">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero">
        <div className="hero-text">
          <div className="hero-text-top">
            <p className="eyebrow">Computer Engineering Student · ENSIT</p>
            <h1>
              Hi, I&apos;m <span className="accent">Safa Nasri</span>
              <br />
              I build AI solutions that create real value.
            </h1>
            <p>
              Final-year engineering student passionate about artificial intelligence
              and data, motivated by building concrete solutions that create value —
              from RAG assistants and multi-agent systems to forecasting and fraud
              detection. Seeking a 6-month final-year internship starting in
              January 2027. Open to relocation.
            </p>
            <div className="focus-tags">
              {focusAreas.map((area) => (
                <span className="focus-tag" key={area}>{area}</span>
              ))}
            </div>
          </div>
          <div className="btn-row">
            <a className="btn-primary" href="#projects">View my projects</a>
            <a
              className="btn-secondary"
              href="https://mail.google.com/mail/?view=cm&fs=1&to=safanasri2003@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Contact me
            </a>
            <Socials />
          </div>
        </div>
        <div className="hero-photo">
          <img src="/profile.jpg" alt="Safa Nasri" />
        </div>
      </div>
    </section>
  );
}
