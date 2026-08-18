"use client";
import { useEffect } from "react";
import MediaSlot from "./MediaSlot";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    function handleKey(e) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal__overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal__panel" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal__media">
          <MediaSlot
            label={project.mediaLabel}
            src={project.mediaSrc}
            type={project.mediaType}
          />
        </div>

        <span className="case__tag">{project.tag}</span>
        <h3 id="modal-title">{project.title}</h3>
        <p className="case__brief">{project.brief}</p>

        <div className="case__block">
          <h4>Analysis</h4>
          <ul>
            {project.analysis.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="case__block">
          <h4>Result</h4>
          <ul>
            {project.result.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="case__block">
          <h4>Conclusion</h4>
          <p>{project.conclusion}</p>
        </div>
        <div className="case__stack">
          {project.stack.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
        {project.links && project.links.length > 0 && (
          <div className="case__links">
            {project.links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="case__link"
              >
                {l.label} →
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}