import { useEffect, useState } from 'react'

import {
  getBlogposts,
  createBlogpost,
  updateBlogpost,
  deleteBlogpost,
} from '../api/blogposts'

import { useAuth } from '../auth/AuthContext'

import BlogpostCard from '../components/BlogpostCard'
import BlogpostForm from '../components/BlogpostForm'

export default function BlogpostsPage() {
  const { canEdit } = useAuth()

  // Blogpostgegevens.
  const [blogposts, setBlogposts] = useState([])
  const [status, setStatus] = useState('loading')
  const [error, setError] = useState('')

  // undefined = formulier gesloten
  // null = nieuwe blogpost
  // object = bestaande blogpost wijzigen
  const [editing, setEditing] = useState(undefined)

  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const [message, setMessage] = useState('')

  const [reloadKey, setReloadKey] = useState(0)

  // Blogposts ophalen via de API.
  useEffect(() => {
    const controller = new AbortController()

    setStatus('loading')

    getBlogposts(controller.signal)
      .then(data => {
        if (controller.signal.aborted) return

        setBlogposts(data)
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

  // Lijst vernieuwen.
  function refreshBlogposts() {
    setStatus('loading')
    setReloadKey(previous => previous + 1)
  }

  // Nieuwe blogpost.
  function handleNew() {
    setActionError('')
    setMessage('')
    setEditing(null)
  }

  // Bestaande blogpost wijzigen.
  function handleEdit(blogpost) {
    setActionError('')
    setMessage('')
    setEditing(blogpost)
  }

  // Formulier sluiten.
  function handleCancel() {
    setEditing(undefined)
    setActionError('')
  }

  // Blogpost toevoegen of wijzigen.
  async function handleSave(data) {
    if (!canEdit || editing === undefined || busy) return

    setBusy(true)
    setActionError('')
    setMessage('')

    try {
      if (editing === null) {
        // POST
        await createBlogpost(data)

        setMessage('Blogpost succesvol toegevoegd.')
      } else {
        // PUT
        await updateBlogpost(editing.id, data)

        setMessage('Blogpost succesvol gewijzigd.')
      }

      setEditing(undefined)
      refreshBlogposts()

    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusy(false)
    }
  }

  // Blogpost verwijderen.
  async function handleDelete(blogpost) {
    if (!canEdit || busy) return

    const confirmed = window.confirm(
      `Weet je zeker dat je "${blogpost.titel}" wilt verwijderen?`
    )

    if (!confirmed) return

    setBusy(true)
    setActionError('')
    setMessage('')

    try {
      // DELETE
      await deleteBlogpost(blogpost.id)

      setMessage('Blogpost succesvol verwijderd.')

      if (editing?.id === blogpost.id) {
        setEditing(undefined)
      }

      refreshBlogposts()

    } catch (err) {
      setActionError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <main>

      {/* Originele blogheader */}
      <section className="box-container">

        <div className="box box2 blog-hero">
          <div className="intro-text">

            <h1>Blog</h1>

            <p className="text-cv">
              Hier schrijf ik over wat ik leer tijdens
              het bouwen van mijn portfolio en andere
              projecten binnen mijn opleiding.
            </p>

          </div>
        </div>

        <div className="box box1 blog-hero-image">
          <img
            className="box-image"
            src="/img/deskcv.webp"
            alt="Werkplek met bureau en computer"
          />
        </div>

      </section>

      {/* Blogpostbeheer */}
      <section className="box-container project-list-section">

        {canEdit && (
          <div className="project-create-area">

            {editing === undefined && (
              <button
                type="button"
                className="new-project-button"
                onClick={handleNew}
                disabled={busy}
              >
                + Nieuwe blogpost
              </button>
            )}

            {editing !== undefined && (
              <BlogpostForm
                key={editing?.id ?? 'new'}
                blogpost={editing}
                onSave={handleSave}
                onCancel={handleCancel}
                busy={busy}
                error={actionError}
              />
            )}

          </div>
        )}

        {message && (
          <p className="form-success" role="status">
            {message}
          </p>
        )}

        {actionError && editing === undefined && (
          <p className="form-error" role="alert">
            {actionError}
          </p>
        )}

      </section>

      {/* Blogpostoverzicht */}
      <section className="box-container blog-row react-blog-row">

        <h2 className="visually-hidden">
          Blogberichten
        </h2>

        {status === 'loading' && (
          <p className="page-status">
            Blogposts laden...
          </p>
        )}

        {status === 'error' && (
          <p className="page-status" role="alert">
            {error}
          </p>
        )}

        {status === 'empty' && (
          <p className="page-status">
            Er zijn nog geen blogposts.
          </p>
        )}

        {status === 'success' && (
          <>
            {blogposts.map((blogpost, index) => (
              <BlogpostCard
                key={blogpost.id}
                blogpost={blogpost}
                index={index}
                canEdit={canEdit}
                onEdit={handleEdit}
                onDelete={handleDelete}
                busy={busy}
              />
            ))}
          </>
        )}

      </section>
    </main>
  )
}