import { useEffect, useState } from 'react'

import {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
} from '../api/projects'

import { useAuth } from '../auth/AuthContext'

import ProjectCard from '../components/ProjectCard'
import ProjectForm from '../components/ProjectForm'

export default function ProjectsPage() {
  const { canEdit } = useAuth()

  // Projectgegevens
  const [projects, setProjects] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  // Filteren en sorteren
  const [filter, setFilter] = useState('Alles')
  const [sort, setSort] = useState('default')

  // Formulierstatus:
  // undefined = gesloten
  // null = nieuw project
  // object = bestaand project wijzigen
  const [editing, setEditing] = useState(undefined)

  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [message, setMessage] = useState('')

  const [reloadKey, setReloadKey] = useState(0)

  // Projecten ophalen
  useEffect(() => {
    const controller = new AbortController()

    getProjects(controller.signal)
      .then(data => {
        if (controller.signal.aborted) return

        setProjects(data)
        setStatus(data.length ? 'success' : 'empty')
        setError('')
      })
      .catch(err => {
        if (controller.signal.aborted) return

        setError(err.message)
        setStatus('error')
      })

    return () => controller.abort()
  }, [reloadKey])

  // Lijst vernieuwen
  function refreshProjects() {
    setStatus('loading')
    setReloadKey(previous => previous + 1)
  }

  // Nieuw project
  function handleNew() {
    setActionError('')
    setMessage('')
    setEditing(null)
  }

  // Project wijzigen
  function handleEdit(project) {
    setActionError('')
    setMessage('')
    setEditing(project)
  }

  // Formulier sluiten
  function handleCancel() {
    setEditing(undefined)
    setActionError('')
  }

  // Project toevoegen of wijzigen
  async function handleSave(data) {
    if (!canEdit || editing === undefined) return

    setBusy(true)
    setActionError('')
    setMessage('')

    try {
      if (editing === null) {
        // POST
        await createProject(data)

        setMessage('Project succesvol toegevoegd.')
      } else {
        // PUT
        await updateProject(editing.id, data)

        setMessage('Project succesvol gewijzigd.')
      }

      setEditing(undefined)
      setFilter('Alles')
      refreshProjects()

    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusy(false)
    }
  }

  // Project verwijderen
  async function handleDelete(project) {
    if (!canEdit || busy) return

    const confirmed = window.confirm(
      `Weet je zeker dat je "${project.titel}" wilt verwijderen?`
    )

    if (!confirmed) return

    setBusy(true)
    setActionError('')
    setMessage('')

    try {
      // DELETE
      await deleteProject(project.id)

      setMessage('Project succesvol verwijderd.')

      // Sluit eventueel het formulier voor dit project.
      if (editing?.id === project.id) {
        setEditing(undefined)
      }

      setFilter('Alles')
      refreshProjects()

    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusy(false)
    }
  }

  // Categorieën uit SQL Server
  const categories = [
    'Alles',
    ...new Set(
      projects
        .map(project => project.categorie)
        .filter(Boolean)
    ),
  ]

  // Filteren en sorteren
  const visibleProjects = projects
    .filter(project => (
      filter === 'Alles' ||
      project.categorie === filter
    ))
    .sort((a, b) => {
      if (sort === 'az') {
        return a.titel.localeCompare(b.titel)
      }

      if (sort === 'za') {
        return b.titel.localeCompare(a.titel)
      }

      return 0
    })

  return (
    <main>

      {/* Originele groene header */}
      <section className="box-container">
        <div className="box box1 project-hero">
          <div className="project-hero-content">

            <h1>Mijn projecten</h1>

            <p>
              Een selectie van projecten uit mijn
              HBO-ICT-opleiding waarin ik verschillende
              programmeertechnieken en werkwijzen heb toegepast.
            </p>

          </div>
        </div>
      </section>

      <section className="box-container project-list-section">

        {/* Beheeromgeving */}
        {canEdit && (
          <div className="project-create-area">

            {editing === undefined && (
              <button
                type="button"
                className="new-project-button"
                onClick={handleNew}
                disabled={busy}
              >
                + Nieuw project
              </button>
            )}

            {editing !== undefined && (
              <ProjectForm
                key={editing?.id ?? 'new'}
                project={editing}
                onSave={handleSave}
                onCancel={handleCancel}
                busy={busy}
                error={actionError}
              />
            )}

          </div>
        )}

        {/* Succesmelding */}
        {message && (
          <p className="form-success" role="status">
            {message}
          </p>
        )}

        {/* Foutmelding buiten formulier */}
        {actionError && editing === undefined && (
          <p className="form-error" role="alert">
            {actionError}
          </p>
        )}

        {/* Laden */}
        {status === 'loading' && (
          <p className="page-status">
            Projecten laden...
          </p>
        )}

        {/* API-fout */}
        {status === 'error' && (
          <p className="page-status" role="alert">
            {error}
          </p>
        )}

        {/* Lege lijst */}
        {status === 'empty' && (
          <p className="page-status">
            Er zijn nog geen projecten.
          </p>
        )}

        {/* Projectoverzicht */}
        {status === 'success' && (
          <>

            {/* Filteren en sorteren */}
            <div className="project-controls">

              <div
                className="project-filters"
                role="group"
                aria-label="Filter projecten"
              >
                {categories.map(category => (
                  <button
                    key={category}
                    type="button"
                    className={`filter-button ${
                      filter === category ? 'active' : ''
                    }`}
                    aria-pressed={filter === category}
                    onClick={() => setFilter(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="project-sort-group">
                <label htmlFor="project-sort">
                  Sorteren:
                </label>

                <select
                  id="project-sort"
                  value={sort}
                  onChange={event => setSort(event.target.value)}
                >
                  <option value="default">Standaard</option>
                  <option value="az">A–Z</option>
                  <option value="za">Z–A</option>
                </select>
              </div>

            </div>

            {/* Projectkaarten */}
            <div className="projects-grid">
              {visibleProjects.map(project => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  canEdit={canEdit}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  busy={busy}
                />
              ))}
            </div>

          </>
        )}

      </section>
    </main>
  )
}