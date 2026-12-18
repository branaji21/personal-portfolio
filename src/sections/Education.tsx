import CertificateCard from '../components/CertificateCard'
import { education, otherTraining, technicalTraining, textOnlyTraining } from '../data/education'

export default function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2>Education</h2>

        <div className="card edu-main">
          <h3>{education.degree}</h3>
          <p>
            {education.school}
            <br />
            {education.period}
          </p>

          {education.subjects.length > 0 && (
            <>
              <h4>Relevant subjects</h4>
              <p className="tag-row">
                {education.subjects.map((s) => (
                  <span className="tag" key={s}>{s}</span>
                ))}
              </p>
            </>
          )}

          {education.achievements.length > 0 && (
            <>
              <h4>Achievements</h4>
              <ul className="plain-list">
                {education.achievements.map((a) => (
                  <li key={a}>{a}</li>
                ))}
              </ul>
            </>
          )}
        </div>

        {technicalTraining.length > 0 && (
          <>
            <h3 className="group-title">Technical Training</h3>
            <div className="cert-grid">
              {technicalTraining.map((t) => (
                <CertificateCard key={t.title} item={t} />
              ))}
            </div>
          </>
        )}

        {(otherTraining.length > 0 || textOnlyTraining.length > 0) && (
          <>
            <h3 className="group-title">Other Training and Certifications</h3>
            <div className="cert-grid">
              {otherTraining.map((t) => (
                <CertificateCard key={t.title} item={t} />
              ))}
            </div>
            {textOnlyTraining.length > 0 && (
              <ul className="plain-list">
                {textOnlyTraining.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  )
}