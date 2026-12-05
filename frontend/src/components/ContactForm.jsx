import { useState } from 'react'

const initialForm = {
  name: '',
  email: '',
  message: '',
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('')

  // Controleert de invoer per veld.
  function validateField(name, value) {
    if (name === 'name' && value.trim().length < 2) {
      return 'Vul minimaal 2 tekens in.'
    }

    if (
      name === 'email' &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ) {
      return 'Vul een geldig e-mailadres in.'
    }

    if (name === 'message' && value.trim().length < 10) {
      return 'Schrijf minimaal 10 tekens.'
    }

    return ''
  }

  function handleChange(event) {
    const { name, value } = event.target

    setForm(previous => ({
      ...previous,
      [name]: value,
    }))

    setStatus('')

    if (errors[name]) {
      setErrors(previous => ({
        ...previous,
        [name]: validateField(name, value),
      }))
    }
  }

  function handleBlur(event) {
    const { name, value } = event.target

    setErrors(previous => ({
      ...previous,
      [name]: validateField(name, value),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const newErrors = {
      name: validateField('name', form.name),
      email: validateField('email', form.email),
      message: validateField('message', form.message),
    }

    setErrors(newErrors)

    if (Object.values(newErrors).some(Boolean)) {
      setStatus('Controleer de ingevulde velden.')
      return
    }

    setStatus('Formulier correct ingevuld. Bedankt!')
    setForm(initialForm)
    setErrors({})
  }

  return (
    <section
      className="box-container contact-form-section"
      aria-labelledby="contact-form-title"
    >
      <div className="box contact-form-box">
        <div className="contact-form-container">
          <h2 id="contact-form-title">Stuur een bericht</h2>

          <form
            id="contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <label htmlFor="name">Naam</label>

            <input
              id="name"
              name="name"
              type="text"
              minLength={2}
              required
              value={form.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby="name-error"
              aria-invalid={Boolean(errors.name)}
            />

            <span
              className="field-error"
              id="name-error"
              role="alert"
            >
              {errors.name}
            </span>

            <label htmlFor="email">E-mail</label>

            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby="email-error"
              aria-invalid={Boolean(errors.email)}
            />

            <span
              className="field-error"
              id="email-error"
              role="alert"
            >
              {errors.email}
            </span>

            <label htmlFor="message">Bericht</label>

            <textarea
              id="message"
              name="message"
              rows={5}
              minLength={10}
              required
              value={form.message}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-describedby="message-error"
              aria-invalid={Boolean(errors.message)}
            />

            <span
              className="field-error"
              id="message-error"
              role="alert"
            >
              {errors.message}
            </span>

            <button className="submit-btn" type="submit">
              Versturen
            </button>

            <div
              aria-live="polite"
              className="form-status"
            >
              {status}
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}