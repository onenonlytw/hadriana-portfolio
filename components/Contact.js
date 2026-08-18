export default function Contact() {
  return (
    <>
      <section className="contact" id="contact">
        <div className="section__inner contact__inner">
          <p className="section__eyebrow">05 — Contact</p>
          <h2>Have a role that needs both?</h2>
          <p className="contact__sub">
            Open to Data Analyst, Business Intelligence, or Full-Stack
            Developer roles.
          </p>
          <div className="contact__actions">
            <a
              href="mailto:hadriananurulpertiwi@gmail.com"
              className="btn btn--primary"
            >
              hadriananurulpertiwi@gmail.com
            </a>
          </div>
          <div className="contact__links">
            <a
              href="https://linkedin.com/in/hadriananp"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/onenonlytw"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
      <footer className="footer">
        <div className="section__inner footer__inner">
          <span>Hadriana Nurul Pertiwi — Makassar, Indonesia</span>
          <span>Built with Next.js.</span>
        </div>
      </footer>
    </>
  );
}
