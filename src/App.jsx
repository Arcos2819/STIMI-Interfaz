import { useState } from 'react'
import './index.css'
import Login from './login/Login'
import MainInstructor from './InterfaceInstructor/mainInstructor'
import MainCoordinador from './InterfaceCoordinador/mainCoordinador'

function App() {
  const [rol, setRol] = useState(null) // null | 'instructor' | 'coordinador'

  const handleLogin = (rolDetectado) => {
    setRol(rolDetectado)
  }

  const handleLogout = () => {
    setRol(null)
  }

  if (!rol) return <Login onLogin={handleLogin} />
  if (rol === 'instructor') return <MainInstructor onLogout={handleLogout} />
  if (rol === 'coordinador') return <MainCoordinador onLogout={handleLogout} />

  return null
}

export default App
