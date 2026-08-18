"use client";
import { useState } from "react";
import otherProjects from "./otherProjectsData";
import ProjectModal from "./ProjectModal";

export default function OtherProjects() {
  const [active, setActive] = useState(null);

  return (
    <section className="other" id="other">
      <div className="section__inner">
        <p className="section__eyebrow">03 — Other Projects</p>
        <h2 className="section__title">More work</h2>
        <div className="other__grid">
          {otherProjects.map((p) => (
            <button
              className="mini mini--clickable"
              key={p.id}
              onClick={() => setActive(p)}
              aria-haspopup="dialog"
            >
              <div className="mini__media">
                <span>{p.icon}</span>
              </div>
              <div className="mini__body">
                <span className="mini__tag">{p.tag}</span>
                <h4>{p.title}</h4>
                <p>{p.shortDesc}</p>
                <span className="mini__cta">View case study →</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
