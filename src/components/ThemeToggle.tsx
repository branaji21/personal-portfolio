import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button type="button" className="btn btn-outline theme-toggle" onClick={toggle}>
      Dark mode: {theme === 'dark' ? 'On' : 'Off'}
    </button>
  )
}