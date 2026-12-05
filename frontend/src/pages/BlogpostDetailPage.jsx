import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { getBlogpost } from '../api/blogposts'

export default function BlogpostDetailPage() {
  const { id } = useParams()

  const [result, setResult] = useState({
    id: null,
    status: 'loading',
    blogpost: null,
    error: '',
  })

  useEffect(() => {
    const controller = new AbortController()

    getBlogpost(id, controller.signal)
      .then(blogpost => {
        if (controller.signal.aborted) return

        setResult({
          id,
          status: blogpost ? 'success' : 'not-found',
          blogpost,
          error: '',
        })
      })
      .catch(err => {
        if (controller.signal.aborted) return

        setResult({
          id,
          status: 'error',
          blogpost: null,
          error: err.message,
        })
      })

    return () => controller.abort()
  }, [id])

  // Toon geen oude gegevens wanneer het ID verandert.
  const status = result.id === id
    ? result.status
    : 'loading'

  const blogpost = result.id === id
    ? result.blogpost
    : null

  return (
    <main>
      <section className="project-detail-page">
        <Link to="/blogposts">
          ← Terug naar blog
        </Link>

        {status === 'loading' && (
          <p>Blogpost laden...</p>
        )}

        {status === 'error' && (
          <p role="alert">{result.error}</p>
        )}

        {status === 'not-found' && (
          <p>Deze blogpost bestaat niet.</p>
        )}

        {status === 'success' && blogpost && (
          <article>
            <h1>{blogpost.titel}</h1>

            <time dateTime={blogpost.publicatiedatum}>
              {new Date(
                blogpost.publicatiedatum
              ).toLocaleDateString('nl-NL')}
            </time>

            <p className="blogpost-content">
              {blogpost.inhoud}
            </p>
          </article>
        )}
      </section>
    </main>
  )
}