import { useState } from 'react'
import { navItems, sectionIds } from '../data/navigation'
import { useActiveSection } from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle'

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)

  return (
    <header className="sidebar">
      <div className="sidebar-top">
        <a href="#home" className="brand" aria-label="Jude Braña, back to top">
          JB
        </a>
        <button
          type="button"
          className="btn btn-outline menu-btn"
          aria-expanded={open}
          aria-controls="sidebar-panel"
          onClick={() => setOpen(!open)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <div id="sidebar-panel" className={`sidebar-panel${open ? ' open' : ''}`}>
        <nav aria-label="Main">
          <ul className="site-nav">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={active === item.id ? 'active' : ''}
                  aria-current={active === item.id ? 'true' : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-bottom">
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}