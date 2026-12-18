import { aboutParagraphs } from '../data/profile'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about">
        <h2>About Me</h2>
        {aboutParagraphs.map((text) => (
          <p key={text}>{text}</p>
        ))}
      </div>
    </section>
  )
}
