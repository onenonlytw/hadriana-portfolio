const certifications = [
  {
    title: "Associate Data Scientist",
    issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
    year: "2024",
  },
  {
    title: "Data Analyst Class",
    issuer: "Screenesia",
    year: "2025",
  },
  {
    title: "Data Analysis with Python",
    issuer: "Dicoding Indonesia",
    year: "2025",
  },
  {
    title: "PCAP: Programming Essentials in Python",
    issuer: "OpenEDG Python Institute",
    year: "2021",
  },
];

export default function Certifications() {
  return (
    <section className="certs" id="certifications">
      <div className="section__inner">
        <p className="section__eyebrow">05 — Certifications</p>
        {/* <h2 className="section__title">Formal training</h2> */}
        <div className="certs__grid">
          {certifications.map((c) => (
            <div className="cert" key={c.title}>
              <span className="cert__year">{c.year}</span>
              <h4>{c.title}</h4>
              <p>{c.issuer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}