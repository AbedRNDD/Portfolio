import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getProject } from '../api/projects'

// Detailpagina voor één project.
export default function ProjectDetailPage() {
  const { id } = useParams()

  const [result, setResult] = useState({
    id: null,
    status: 'loading',
    project: null,
    error: '',
  })

  useEffect(() => {
    const controller = new AbortController()

    getProject(id, controller.signal)
      .then(project => {
        if (controller.signal.aborted) return

        setResult({
          id,
          status: project ? 'success' : 'not-found',
          project,
          error: '',
        })
      })
      .catch(error => {
        if (controller.signal.aborted) return

        setResult({
          id,
          status: 'error',
          project: null,
          error: error.message,
        })
      })

    return () => controller.abort()
  }, [id])

  // Voorkomt dat gegevens van een vorig ID zichtbaar blijven.
  const status = result.id === id ? result.status : 'loading'
  const project = result.id === id ? result.project : null

  return (
    <main>
      <section className="project-detail-page">

        <Link to="/projects">
          ← Terug naar projecten
        </Link>

        {status === 'loading' && (
          <p>Project laden...</p>
        )}

        {status === 'error' && (
          <p role="alert">{result.error}</p>
        )}

        {status === 'not-found' && (
          <p>Dit project bestaat niet.</p>
        )}

        {status === 'success' && project && (
          <article>
            <h1>{project.titel}</h1>

            <p>{project.beschrijving}</p>

            <p>
              <strong>Categorie:</strong> {project.categorie}
            </p>

            {project.datum && (
              <p>
                <strong>Datum:</strong>{' '}
                {new Date(project.datum).toLocaleDateString('nl-NL')}
              </p>
            )}

            {project.gitHubUrl && (
              <a
                href={project.gitHubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Bekijk op GitHub ↗
              </a>
            )}
          </article>
        )}

      </section>
    </main>
  )
}