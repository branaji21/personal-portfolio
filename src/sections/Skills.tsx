import { skillGroups } from '../data/skills'

export default function Skills() {
  const groups = skillGroups.filter((g) => g.items.length > 0)

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2>Skills</h2>
        <div className="skills-grid">
          {groups.map((group) => (
            <div className="card skill-group" key={group.name}>
              <h3>{group.name}</h3>
              <ul className="skill-list">
                {group.items.map((skill) => (
                  <li key={skill.name}>
                    <span>{skill.name}</span>
                    <span className="tag">{skill.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}