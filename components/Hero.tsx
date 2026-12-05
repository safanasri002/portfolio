import Socials from "./Socials";

const focusAreas = ["LLMs & Generative AI", "Machine Learning", "MLOps", "Data"];

export default function Hero() {
  return (
    <section className="hero-wrap" id="home">
      <div className="hero">
        <div className="hero-text">
          <div className="hero-text-top">
            <p className="eyebrow">Computer Engineering Student · ENSIT</p>
            <h1>
              Hi, I&apos;m <em className="accent">Safa Nasri</em>.
              <br />
              I build AI that creates <span className="squiggle">real value</span>.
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
          <div className="photo-arch">
            <img src="/profile.jpg" alt="Safa Nasri" />
          </div>
          <span className="sticker" aria-hidden="true">
            PFE<br />Jan 2027
          </span>
        </div>
      </div>
    </section>
  );
}
