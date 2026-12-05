import Socials from "./Socials";

export default function Footer() {
  return (
    <footer id="contact">
      <p className="eyebrow">Get in touch</p>
      <h2>Let&apos;s <em>talk</em></h2>
      <p>Seeking a 6-month final-year internship in AI and Data starting January 2027. Open to relocation.</p>
      <a
        className="btn-primary contact-cta"
        href="https://mail.google.com/mail/?view=cm&fs=1&to=safanasri2003@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        Send an email
      </a>
      <Socials />
      <p className="footnote">© 2026 Safa Nasri. Made with coffee, care and a bit of code.</p>
    </footer>
  );
}
