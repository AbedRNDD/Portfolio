import { useState } from 'react'

export default function BlogpostForm({
  blogpost = null,
  onSave,
  onCancel,
  busy,
  error,
}) {
  const isEditing = blogpost !== null

  const [form, setForm] = useState({
    titel: blogpost?.titel ?? '',
    inhoud: blogpost?.inhoud ?? '',
    publicatiedatum:
      blogpost?.publicatiedatum?.slice(0, 10) ??
      new Date().toISOString().slice(0, 10),
  })

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()


    onSave({
      titel: form.titel.trim(),
      inhoud: form.inhoud.trim(),
      publicatiedatum: `${form.publicatiedatum}T00:00:00`,
    })
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <h2>
        {isEditing ? 'Blogpost wijzigen' : 'Nieuwe blogpost'}
      </h2>

      <label htmlFor="blog-titel">
        Titel *
      </label>

      <input
        id="blog-titel"
        name="titel"
        type="text"
        value={form.titel}
        onChange={handleChange}
        required
        maxLength={150}
      />

      <label htmlFor="blog-inhoud">
        Inhoud *
      </label>

      <textarea
        id="blog-inhoud"
        name="inhoud"
        value={form.inhoud}
        onChange={handleChange}
        rows={8}
        required
      />

      <label htmlFor="blog-datum">
        Publicatiedatum *
      </label>

      <input
        id="blog-datum"
        name="publicatiedatum"
        type="date"
        value={form.publicatiedatum}
        onChange={handleChange}
        required
      />

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <div className="project-form-actions">
        <button type="submit" disabled={busy}>
          {busy
            ? 'Opslaan...'
            : isEditing
              ? 'Wijzigingen opslaan'
              : 'Blogpost toevoegen'}
        </button>

        <button
          type="button"
          className="cancel-button"
          onClick={onCancel}
          disabled={busy}
        >
          Annuleren
        </button>
      </div>
    </form>
  )
}