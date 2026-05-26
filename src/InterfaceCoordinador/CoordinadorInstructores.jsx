import { useState } from 'react'
import { mockInstructores } from '../data/mockData'

function CoordinadorInstructores() {
  const [tab, setTab] = useState('activos')
  const [busqueda, setBusqueda] = useState('')
  const [instructores, setInstructores] = useState(mockInstructores)
  const [toast, setToast] = useState('')

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const activos = instructores.filter(i => i.estado === 'Activo')
  const inactivos = instructores.filter(i => i.estado === 'Inactivo')

  const lista = (tab === 'activos' ? activos : inactivos).filter(i =>
    !busqueda ||
    i.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    i.area.toLowerCase().includes(busqueda.toLowerCase()) ||
    i.cedula.includes(busqueda)
  )

  const toggleEstado = (id) => {
    setInstructores(instructores.map(i =>
      i.id === id ? { ...i, estado: i.estado === 'Activo' ? 'Inactivo' : 'Activo' } : i
    ))
    showToast('Estado del instructor actualizado.')
  }

  const eliminar = (id) => {
    if (window.confirm('¿Eliminar este instructor? Esta acción no se puede deshacer.')) {
      setInstructores(instructores.filter(i => i.id !== id))
      showToast('Instructor eliminado del sistema.')
    }
  }

  const iniciales = (nombre) => nombre.split(' ').slice(0, 2).map(w => w[0]).join('')

  return (
    <div>
      <div className="flex justify-between items-center mb-20 wrap gap-12">
        <div>
          <h2 className="page-title">Gestión de Instructores</h2>
          <p className="page-subtitle">Administra los perfiles y accesos de los instructores</p>
        </div>
        <button className="btn btn-primary" onClick={() => showToast('Formulario de nuevo instructor próximamente.')}>+ Nuevo Instructor</button>
      </div>

      {/* Búsqueda */}
      <div className="search-bar mb-16">
        <div className="search-wrap">
          <SearchIcon />
          <input className="input" placeholder="Buscar por nombre, cédula o área..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        </div>
        <select className="select" style={{ width: 180 }}>
          <option>Todos los roles</option>
          <option>Instructor</option>
          <option>Apoyo Administrativo</option>
        </select>
      </div>

      {/* Tabs */}
      <div className="tabs-wrap mb-20">
        <button className={`tab-btn${tab === 'activos' ? ' active' : ''}`} onClick={() => setTab('activos')}>
          Activos ({activos.length})
        </button>
        <button className={`tab-btn${tab === 'inactivos' ? ' active' : ''}`} onClick={() => setTab('inactivos')}>
          Inactivos ({inactivos.length})
        </button>
      </div>

      {/* Lista */}
      {lista.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <p className="text-secondary">No se encontraron instructores.</p>
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {lista.map(inst => (
          <div key={inst.id} className="instructor-card">
            <div className="flex gap-14 items-start">
              {/* Avatar */}
              <div className="avatar-circle">{iniciales(inst.nombre)}</div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div className="flex items-center gap-10 mb-6 wrap">
                  <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-primary)' }}>{inst.nombre}</span>
                  <span className={`badge ${inst.estado === 'Activo' ? 'badge-activo' : 'badge-inactivo'}`}>{inst.estado}</span>
                  <span className="badge badge-revision" style={{ fontSize: 10 }}>{inst.area}</span>
                </div>
                <p className="text-sm text-muted mb-10">CC: {inst.cedula}</p>

                <div className="grid-2" style={{ gap: '6px 20px' }}>
                  <div className="info-row"><MailIcon /> {inst.email}</div>
                  <div className="info-row"><PhoneIcon /> {inst.telefono}</div>
                  <div className="info-row"><CalIcon /> Ingresó: {inst.fechaIngreso}</div>
                  <div className="info-row"><FileIcon /> {inst.totalInformes} informes totales</div>
                </div>

                {inst.tasaAprobacion && (
                  <div className="mt-10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs text-secondary">Tasa de Aprobación</span>
                      <span className="text-xs font-semibold text-blue">{inst.tasaAprobacion}%</span>
                    </div>
                    <div className="progress-wrap">
                      <div className="progress-bar progress-blue" style={{ width: `${inst.tasaAprobacion}%` }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Acciones */}
              <div className="flex flex-col gap-8">
                <button className="btn btn-outline btn-sm" onClick={() => showToast(`Ver perfil de ${inst.nombre}`)}>Ver Perfil</button>
                <button className="btn btn-outline btn-sm" onClick={() => showToast(`Descargando historial de ${inst.nombre}`)}>Historial</button>
                <button
                  className="btn btn-sm"
                  style={{ background: inst.estado === 'Activo' ? 'rgba(234,88,12,0.1)' : 'rgba(37,99,235,0.1)', color: inst.estado === 'Activo' ? '#fb923c' : '#60a5fa', border: `1px solid ${inst.estado === 'Activo' ? '#c2410c' : '#1d4ed8'}` }}
                  onClick={() => toggleEstado(inst.id)}>
                  {inst.estado === 'Activo' ? 'Desactivar' : 'Activar'}
                </button>
                <button className="btn btn-outline-red btn-sm" onClick={() => eliminar(inst.id)}>Eliminar</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {toast && <div className="toast"><span style={{ color: '#4ade80' }}>✓</span> {toast}</div>}
    </div>
  )
}

const SearchIcon = () => <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
const MailIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const PhoneIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.01 1.18C.01.67.22.18.6.09A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" strokeLinecap="round" strokeLinejoin="round"/></svg>
const CalIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
const FileIcon = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>

export default CoordinadorInstructores
