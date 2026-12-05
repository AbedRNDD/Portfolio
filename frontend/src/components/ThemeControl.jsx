import { useEffect, useRef, useState } from 'react'

const sunApiUrl =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=52.0705&longitude=4.3007' +
  '&daily=sunrise,sunset' +
  '&timezone=Europe%2FAmsterdam&forecast_days=1'

const themes = [
  { value: 'automatic', label: 'Automatisch' },
  { value: 'light', label: 'Licht' },
  { value: 'dark', label: 'Donker' },
]

function formatTime(dateTime) {
  return dateTime.split('T')[1].slice(0, 5)
}

function getAmsterdamTime() {
  return new Intl.DateTimeFormat('nl-NL', {
    timeZone: 'Europe/Amsterdam',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(new Date())
}

export default function ThemeControl() {
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('portfolio-theme')

    return themes.some(item => item.value === savedTheme)
      ? savedTheme
      : 'automatic'
  })

  const [menuOpen, setMenuOpen] = useState(false)
  const [sunData, setSunData] = useState(null)
  const [sunError, setSunError] = useState(false)
  const [currentTime, setCurrentTime] = useState(getAmsterdamTime)

  const menuRef = useRef(null)

  // Haalt de zongegevens op bij de externe API.
  useEffect(() => {
    const controller = new AbortController()

    async function loadSunData() {
      try {
        const response = await fetch(sunApiUrl, {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error('Zondata ophalen mislukt.')
        }

        const data = await response.json()

        setSunData({
          sunrise: formatTime(data.daily.sunrise[0]),
          sunset: formatTime(data.daily.sunset[0]),
        })
      } catch (error) {
        if (error.name !== 'AbortError') {
          setSunError(true)
        }
      }
    }

    loadSunData()

    return () => controller.abort()
  }, [])

  // Controleert iedere minuut de tijd.
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getAmsterdamTime())
    }, 60000)

    return () => clearInterval(interval)
  }, [])

  // Bepaalt welk thema actief moet zijn.
  const isDark =
    theme === 'dark' ||
    (
      theme === 'automatic' &&
      sunData !== null &&
      (
        currentTime < sunData.sunrise ||
        currentTime >= sunData.sunset
      )
    )

  // Past het thema toe op de website.
  useEffect(() => {
    document.body.classList.toggle('dark-mode', isDark)

    localStorage.setItem('portfolio-theme', theme)
  }, [theme, isDark])

  // Sluit het menu bij klikken buiten het menu of Escape.
  useEffect(() => {
    function handleClick(event) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target)
      ) {
        setMenuOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handleClick)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handleClick)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  return (
    <div className="theme-control" ref={menuRef}>
      <button
        type="button"
        className="theme-toggle"
        aria-label="Thema kiezen"
        aria-controls="theme-menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(previous => !previous)}
      >
        <i
          aria-hidden="true"
          className={
            isDark
              ? 'fa-solid fa-moon'
              : 'fa-solid fa-sun'
          }
        />
      </button>

      <div
        id="theme-menu"
        className={`theme-menu ${menuOpen ? 'show' : ''}`}
        aria-label="Thema kiezen"
        role="group"
      >
        <p className="theme-menu-title">Thema</p>

        {themes.map(item => (
          <button
            key={item.value}
            type="button"
            className={
              `theme-option ${theme === item.value ? 'active' : ''}`
            }
            aria-pressed={theme === item.value}
            onClick={() => setTheme(item.value)}
          >
            {item.label}
          </button>
        ))}

        <p
          className="theme-sun-times"
          aria-live="polite"
        >
          {sunError
            ? 'Zondata kon niet worden geladen.'
            : sunData
              ? `Zonsopkomst ${sunData.sunrise} · Zonsondergang ${sunData.sunset}`
              : 'Zondata laden...'}
        </p>
      </div>
    </div>
  )
}