import { Link } from 'react-router'

export default function ProjectCard({
  project,
  canEdit,
  onEdit,
  onDelete,
  busy,
}) {
  return (
    <article className="project-card react-project-card">

      <div className="project-card-header">
        <span>{project.categorie}</span>
      </div>

      <div className="project-details">

        <h2>{project.titel}</h2>

        <p>{project.beschrijving}</p>

        <Link to={`/projects/${project.id}`}>
          Bekijk project →
        </Link>

        {project.gitHubUrl && (
          <a
            href={project.gitHubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Bekijk op GitHub ↗
          </a>
        )}

        {/* Alleen Editor en Admin */}
        {canEdit && (
          <div className="project-management-buttons">

            <button
              type="button"
              className="edit-project-button"
              onClick={() => onEdit(project)}
              disabled={busy}
            >
              Wijzigen
            </button>

            <button
              type="button"
              className="delete-project-button"
              onClick={() => onDelete(project)}
              disabled={busy}
            >
              Verwijderen
            </button>

          </div>
        )}

      </div>
    </article>
  )
}