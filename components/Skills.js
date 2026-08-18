const skillGroups = [
  {
    title: "Data & Analytics",
    tags: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "SQL",
      "Power BI",
      "Streamlit",
      "EDA",
      "Statistical Analysis",
      "Excel",
      "Google Sheets",
    ],
  },
  {
    title: "Engineering",
    tags: [
      "JavaScript",
      "Next.js",
      "React.js",
      "Vue.js",
      "Node.js",
      "Express.js",
      "Laravel",
      "MySQL",
      "MongoDB",
      "Git",
    ],
  },
];

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="section__inner">
        <p className="section__eyebrow">04 — Toolkit</p>
        <div className="skills__grid">
          {skillGroups.map((g) => (
            <div className="skillcol" key={g.title}>
              <h3>{g.title}</h3>
              <div className="tags">
                {g.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
