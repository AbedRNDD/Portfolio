import { BrowserRouter, Routes, Route } from 'react-router'
import Footer from './components/Footer'
import { AuthProvider } from './auth/AuthContext'

import Navbar from './components/Navbar'

import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import ProjectDetailPage from './pages/ProjectDetailPage'

import BlogpostsPage from './pages/BlogpostsPage'
import BlogpostDetailPage from './pages/BlogpostDetailPage'

import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'

function NotFoundPage() {
  return (
    <main className="project-detail-page">
      <h1>404 - Pagina niet gevonden</h1>
      <p>Deze pagina bestaat niet.</p>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />

        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route
            path="/projects"
            element={<ProjectsPage />}
          />

          <Route
            path="/projects/:id"
            element={<ProjectDetailPage />}
          />

          <Route
            path="/blogposts"
            element={<BlogpostsPage />}
          />

          <Route
            path="/blogposts/:id"
            element={<BlogpostDetailPage />}
          />

          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/register"
            element={<RegisterPage />}
          />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
        <Footer />
      </AuthProvider>
    </BrowserRouter>
  )
}