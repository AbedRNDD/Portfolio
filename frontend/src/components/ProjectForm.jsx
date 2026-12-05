import { useState } from 'react'

export default function ProjectForm({
  project = null,
  onSave,
  onCancel,
  busy,
  error,
}) {
  const isEditing = project !== null

  // Bestaande gegevens gebruiken bij wijzigen.
  const [form, setForm] = useState({
    titel: project?.titel ?? '',
    beschrijving: project?.beschrijving ?? '',
    categorie: project?.categorie ?? '',
    gitHubUrl: project?.gitHubUrl ?? '',
    datum: project?.datum?.slice(0, 10)
      ?? new Date().toISOString().slice(0, 10),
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
      beschrijving: form.beschrijving.trim(),
      categorie: form.categorie.trim(),
      gitHubUrl: form.gitHubUrl.trim(),
      datum: `${form.datum}T00:00:00`,
    })
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>

      <h2>
        {isEditing ? 'Project wijzigen' : 'Nieuw project'}
      </h2>

      <label htmlFor="project-titel">
        Titel *
      </label>

      <input
        id="project-titel"
        name="titel"
        value={form.titel}
        onChange={handleChange}
        required
        maxLength={150}
      />

      <label htmlFor="project-beschrijving">
        Beschrijving *
      </label>

      <textarea
        id="project-beschrijving"
        name="beschrijving"
        value={form.beschrijving}
        onChange={handleChange}
        required
        rows={5}
      />

      <label htmlFor="project-categorie">
        Categorie *
      </label>

      <input
        id="project-categorie"
        name="categorie"
        value={form.categorie}
        onChange={handleChange}
        required
      />

      <label htmlFor="project-github">
        GitHub URL
      </label>

      <input
        id="project-github"
        name="gitHubUrl"
        type="url"
        value={form.gitHubUrl}
        onChange={handleChange}
        placeholder="https://github.com/..."
      />

      <label htmlFor="project-datum">
        Datum *
      </label>

      <input
        id="project-datum"
        name="datum"
        type="date"
        value={form.datum}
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
              : 'Project toevoegen'}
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