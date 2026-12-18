import Sidebar from './components/Sidebar'
import { navItems } from './data/navigation'
import Hero from './sections/Hero'
import About from './sections/About'
import Education from './sections/Education'
import Skills from './sections/Skills'
import Projects from './sections/Projects'
import Experience from './sections/Experience'
import Contact from './sections/Contact'

const built = ['home', 'about', 'education', 'skills', 'projects', 'experience', 'contact']

function App() {
  return (
    <>
      <Sidebar />
      <main className="main-content">
        <Hero />
       
<About />
<Education />
<Skills />
<Projects />
<Experience />
<Contact />
        {/* Temporary blocks until these sections are built */}
        {navItems
          .filter((item) => !built.includes(item.id))
          .map((item) => (
            <section key={item.id} id={item.id} className="section test-section">
              <div className="container">
                <h2>{item.label}</h2>
              </div>
            </section>
          ))}
      </main>
    </>
  )
}

export default App