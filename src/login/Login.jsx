import { useState } from 'react'
import './Login.css'

function Login({ onLogin }) {
  const [view, setView] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [cedula, setCedula] = useState('')
  const [code, setCode] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const detectRol = (em) => {
    const e = em.toLowerCase()
    if (e.includes('instructor') || e.includes('docente')) return 'instructor'
    if (e.includes('coordinador') || e.includes('admin')) return 'coordinador'
    return null
  }

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    const rol = detectRol(email)
    if (!rol || password.length < 3) {
      setError('Credenciales inválidas. Verifique su correo y contraseña.')
      return
    }
    onLogin(rol)
  }

  const handleRegister = (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirmPassword) { setError('Las contraseñas no coinciden'); return }
    if (!username || !email || !cedula || !password) { setError('Complete todos los campos'); return }
    setSuccess('Cuenta creada exitosamente. Espere activación del coordinador.')
    setTimeout(() => { setSuccess(''); setView('login') }, 2500)
  }

  const handleRecuperar = (e) => {
    e.preventDefault()
    setError('')
    if (!email || !cedula) { setError('Ingrese su correo y cédula'); return }
    setView('crearNueva')
  }

  const handleNuevaPassword = (e) => {
    e.preventDefault()
    setError('')
    if (password !== confirmPassword) { setError('Las contraseñas no coinciden'); return }
    setSuccess('Contraseña actualizada correctamente.')
    setTimeout(() => { setSuccess(''); setView('login') }, 2000)
  }

  return (
    <div className="login-container">
      {/* COLUMNA IZQUIERDA */}
      <div className="login-left">
        <div className="login-logo-box">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.8">
            <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414A1 1 0 0119 9.414V19a2 2 0 01-2 2z"/>
          </svg>
        </div>
        <h1 className="login-title">STIMI</h1>
        <p className="login-subtitle">CGDSS Yamboro</p>
        <p className="login-desc">
          Sistema de Gestión y Aprobación de Informes Mensuales para el Centro de Gestión y Desarrollo Sostenible Surcolombiano del Tecnoparque SENA.
        </p>
        <div className="login-features">
          {[
            { d: "M13 10V3L4 14h7v7l9-11h-7z", label: "Ágil" },
            { d: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z", label: "Visible" },
            { d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", label: "Control" },
          ].map((ic, i) => (
            <div key={i} className="login-feature-item">
              <div className="login-feature-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#bbf7d0" strokeWidth="2">
                  <path d={ic.d} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <span className="login-feature-label">{ic.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* COLUMNA DERECHA */}
      <div className="login-right">
        <div className="login-form-container">

          {/* LOGIN */}
          {view === 'login' && (
            <>
              <h2 className="login-form-title">Iniciar Sesión</h2>
              <p className="login-form-subtitle">Accede a tu cuenta institucional</p>
              {error && <div className="error-style">{error}</div>}
              <form onSubmit={handleLogin} className="login-form">
                <div className="form-group">
                  <label className="form-label">Correo institucional</label>
                  <div className="input-icon-wrap">
                    <MailIcon />
                    <input className="input" type="email" placeholder="correo@sena.edu.co" value={email} onChange={e => setEmail(e.target.value)} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Contraseña</label>
                  <div className="input-icon-wrap">
                    <LockIcon />
                    <input className="input" type={showPass ? 'text' : 'password'} placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
                    <button type="button" className="input-eye" onClick={() => setShowPass(!showPass)}>
                      {showPass ? <EyeOffIcon /> : <EyeIcon />}
                    </button>
                  </div>
                </div>
                <div className="login-forgot-wrap">
                  <span onClick={() => { setError(''); setView('recuperar') }} className="login-link">¿Olvidaste tu contraseña?</span>
                </div>
                <button type="submit" className="btn btn-primary btn-lg btn-full">Iniciar Sesión</button>
              </form>
              <p className="login-footer-text">
                ¿No tienes cuenta?{' '}
                <span onClick={() => { setError(''); setView('registrar') }} className="login-link-bold">Regístrate aquí</span>
              </p>
            </>
          )}

          {/* REGISTRO */}
          {view === 'registrar' && (
            <>
              <button className="btn btn-ghost login-back-btn" onClick={() => { setError(''); setView('login') }}>
                <BackIcon /> Volver al inicio de sesión
              </button>
              <h2 className="login-form-title small">Crear Cuenta</h2>
              <p className="login-form-subtitle small-mb">Registro exclusivo para instructores</p>
              {error && <div className="error-style">{error}</div>}
              {success && <div className="success-style">{success}</div>}
              <form onSubmit={handleRegister} className="login-form gap-small">
                <div className="form-group">
                  <label className="form-label">Nombre completo</label>
                  <input className="input" type="text" placeholder="Nombre y apellidos" value={username} onChange={e => setUsername(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Cédula de ciudadanía</label>
                  <input className="input" type="text" placeholder="Número de cédula" value={cedula} onChange={e => setCedula(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Correo institucional</label>
                  <input className="input" type="email" placeholder="instructor@sena.edu.co" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Teléfono</label>
                  <input className="input" type="tel" placeholder="+57 310 000 0000" value={phone} onChange={e => setPhone(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Contraseña</label>
                  <input className="input" type={showPass ? 'text' : 'password'} placeholder="Contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirmar contraseña</label>
                  <input className="input" type={showConfirm ? 'text' : 'password'} placeholder="Confirme la contraseña" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary btn-lg btn-full login-submit-btn">Crear Cuenta</button>
              </form>
            </>
          )}

          {/* RECUPERAR */}
          {view === 'recuperar' && (
            <>
              <button className="btn btn-ghost login-back-btn" onClick={() => { setError(''); setView('login') }}>
                <BackIcon /> Volver
              </button>
              <h2 className="login-form-title small">Recuperar Contraseña</h2>
              <p className="login-form-subtitle small-mb">Ingresa tu cédula y correo institucional</p>
              {error && <div className="error-style">{error}</div>}
              <form onSubmit={handleRecuperar} className="login-form gap-small">
                <div className="form-group">
                  <label className="form-label">Cédula de ciudadanía</label>
                  <input className="input" type="text" placeholder="Número de cédula" value={cedula} onChange={e => setCedula(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Correo institucional</label>
                  <input className="input" type="email" placeholder="correo@sena.edu.co" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary btn-lg btn-full">Recuperar Contraseña</button>
              </form>
            </>
          )}

          {/* CREAR NUEVA CONTRASEÑA */}
          {view === 'crearNueva' && (
            <>
              <h2 className="login-form-title small">Nueva Contraseña</h2>
              <p className="login-form-subtitle small-mb">Ingresa y confirma tu nueva contraseña</p>
              {error && <div className="error-style">{error}</div>}
              {success && <div className="success-style">{success}</div>}
              <form onSubmit={handleNuevaPassword} className="login-form gap-small">
                <div className="form-group">
                  <label className="form-label">Nueva contraseña</label>
                  <input className="input" type={showPass ? 'text' : 'password'} placeholder="Nueva contraseña" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Confirmar contraseña</label>
                  <input className="input" type={showConfirm ? 'text' : 'password'} placeholder="Confirme la contraseña" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary btn-lg btn-full">Guardar Contraseña</button>
              </form>
            </>
          )}

        </div>
      </div>
    </div>
  )
}

const MailIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const LockIcon = () => (
  <svg className="input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
    <path d="M7 11V7a5 5 0 0110 0v4" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const EyeIcon = () => (
  <svg className="login-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const EyeOffIcon = () => (
  <svg className="login-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="1" y1="1" x2="23" y2="23" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)
const BackIcon = () => (
  <svg className="login-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M19 12H5M12 5l-7 7 7 7" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default Login
