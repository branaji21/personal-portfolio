import { experience } from '../data/experience'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <h2>Experience</h2>
        <div className="exp-list">
          {experience.map((item) => (
            <article className="card exp-card" key={item.title}>
              <span className="tag">{item.kind}</span>
              <h3>{item.title}</h3>
              <p className="exp-place">{item.place}</p>
              {item.period && <p className="exp-period">{item.period}</p>}
              {item.detail && <p>{item.detail}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}