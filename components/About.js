const FACTS = [
  { num: "10,000+", label: "customer records processed for REWANA dashboard" },
  { num: "99.5%", label: "production uptime maintained" },
  { num: "40%", label: "reduction in manual monthly reporting" },
  { num: "BNSP", label: "certified Associate Data Scientist" },
];

export default function About() {
  return (
    <section className="about" id="about">
      <div className="section__inner">
        <p className="section__eyebrow">01 — About</p>
        <div className="about__grid">
          <p className="about__lead">
            I&apos;m an Informatics Engineering graduate currently working as
            a Programmer at PT Telkom Infrastruktur Area 4 Makassar, where I maintain and extend the
            internal analytics dashboard my unit's leadership relies on. I&apos;m transitioning
            that experience — end-to-end ownership of a data question, from
            raw records to a visualization someone acts on — into a
            dedicated Data Analyst role.
          </p>
          <div className="about__facts">
            {FACTS.map((f) => (
              <div className="fact" key={f.num}>
                <span className="fact__num">{f.num}</span>
                <span className="fact__label">{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
