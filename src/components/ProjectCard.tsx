import type { Project } from '../data/projects'

type Props = { project: Project; onOpen: (project: Project) => void }

export default function ProjectCard({ project, onOpen }: Props) {
  return (
    <article className="card project-card">
      {project.image ? (
        <img
          className="project-cover"
          src={project.image}
          alt={`Cover image for ${project.title}`}
          loading="lazy"
        />
      ) : (
        <div className="project-cover project-placeholder" aria-hidden="true">
          {project.tags[0]}
        </div>
      )}
      <div className="project-body">
        <h3>{project.title}</h3>
        <p className="project-role">{project.role}</p>
        <p className="project-summary">{project.summary}</p>
        <p className="tag-row">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>{tag}</span>
          ))}
        </p>
        <button type="button" className="btn btn-primary" onClick={() => onOpen(project)}>
          View Details
        </button>
      </div>
    </article>
  )
}