import MediaSlot from "./MediaSlot";
import featuredProjects from "./featuredProjectsData";

export default function FeaturedProjects() {
  return (
    <section className="featured" id="featured">
      <div className="section__inner">
        <p className="section__eyebrow">02 — Featured Work</p>
        <h2 className="section__title">Case studies</h2>

        {featuredProjects.map((p) => (
          <article
            key={p.id}
            id={p.id}
            className={`case${p.reverse ? " case--reverse" : ""}`}
          >
            <div className="case__media">
              <MediaSlot
                label={p.mediaLabel}
                src={p.mediaSrc}
                type={p.mediaType}
              />
            </div>
            <div className="case__body">
              <span className="case__tag">{p.tag}</span>
              <h3>{p.title}</h3>
              <p className="case__brief">{p.brief}</p>

              <div className="case__block">
                <h4>Analysis</h4>
                <ul>
                  {p.analysis.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="case__block">
                <h4>Result</h4>
                <ul>
                  {p.result.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="case__block">
                <h4>Conclusion</h4>
                <p>{p.conclusion}</p>
              </div>
              <div className="case__stack">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="case__link"
                >
                  View on GitHub →
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
