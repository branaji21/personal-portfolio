import { useEffect, useRef } from 'react'
import type { Project } from '../data/projects'

type Props = { project: Project | null; onClose: () => void }

export default function ProjectDialog({ project, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close()
      }}
    >
      {project && (
        <div className="dialog-inner">
          <h3 id="project-dialog-title">{project.title}</h3>
          <p className="project-role">{project.role}</p>
          <p>{project.summary}</p>

          {project.highlights && (
            <ul className="plain-list">
              {project.highlights.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          )}

          {project.note && <p><em>{project.note}</em></p>}

          <p className="tag-row">
            {project.tags.map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </p>

          <button type="button" className="btn btn-outline" onClick={() => ref.current?.close()}>
            Close
          </button>
        </div>
      )}
    </dialog>
  )
}