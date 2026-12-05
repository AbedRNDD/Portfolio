import { Link } from 'react-router'

export default function BlogpostCard({
  blogpost,
  index,
  canEdit,
  onEdit,
  onDelete,
  busy,
}) {
  const cardStyle =
    index % 2 === 0 ? 'blog-box-green' : 'blog-box-dark'

  const date = blogpost.publicatiedatum
    ? new Date(blogpost.publicatiedatum).toLocaleDateString('nl-NL')
    : ''

  return (
    <article className={`blog-box ${cardStyle} react-blog-card`}>

      {date && (
        <time dateTime={blogpost.publicatiedatum}>
          {date}
        </time>
      )}

      <h2>{blogpost.titel}</h2>

      <p>{blogpost.inhoud}</p>

      <Link to={`/blogposts/${blogpost.id}`}>
        Lees verder →
      </Link>

      {/* Alleen Editor en Admin zien deze knoppen. */}
      {canEdit && (
        <div className="project-management-buttons">

          <button
            type="button"
            className="edit-project-button"
            onClick={() => onEdit(blogpost)}
            disabled={busy}
          >
            Wijzigen
          </button>

          <button
            type="button"
            className="delete-project-button"
            onClick={() => onDelete(blogpost)}
            disabled={busy}
          >
            Verwijderen
          </button>

        </div>
      )}
    </article>
  )
}