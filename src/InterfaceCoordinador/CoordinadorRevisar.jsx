import { useState } from 'react'
import { mockInformes, mockInstructores } from '../data/mockData'
import './CoordinadorRevisar.css'

function StatusBadge({ estado }) {
  const map = {
    'Aprobado': 'badge-aprobado',
    'En Revision': 'badge-revision',
    'Requiere Correcciones': 'badge-correccion',
  }
  return <span className={`badge ${map[estado] || 'badge-pendiente'}`}>{estado}</span>
}

function CoordinadorRevisar() {
  const [tab, setTab] = useState('revision')
  const [busqueda, setBusqueda] = useState('')
  const [informes, setInformes] = useState(mockInformes)
  const [modalAprobar, setModalAprobar] = useState(null)
  const [modalRechazar, setModalRechazar] = useState(null)
  const [observacion, setObservacion] = useState('')
  const [toast, setToast] = useState('')

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const getInstructor = (id) => mockInstructores.find(i => i.id === id) || {}

  const aprobar = () => {
    setInformes(informes.map(i => i.id === modalAprobar.id ? { ...i, estado: 'Aprobado', observacion } : i))
    setModalAprobar(null)
    setObservacion('')
    showToast('Informe aprobado correctamente. Se ha notificado al instructor.')
  }

  const rechazar = () => {
    setInformes(informes.map(i => i.id === modalRechazar.id ? { ...i, estado: 'Requiere Correcciones', observacion } : i))
    setModalRechazar(null)
    setObservacion('')
    showToast('Correcciones enviadas al instructor.')
  }

  const enRevision = informes.filter(i => i.estado === 'En Revision')
  const aprobados = informes.filter(i => i.estado === 'Aprobado')
  const correcciones = informes.filter(i => i.estado === 'Requiere Correcciones')

  const tabData = { revision: enRevision, aprobados, correcciones }
  const actual = (tabData[tab] || []).filter(i => {
    const inst = getInstructor(i.instructorId)
    return !busqueda || (inst.nombre || '').toLowerCase().includes(busqueda.toLowerCase()) || i.mes.toLowerCase().includes(busqueda.toLowerCase())
  })

  return (
    <div>
      <h2 className="page-title mb-4">Revisar Informes</h2>
      <p className="page-subtitle mb-20">Gestiona y evalúa los informes enviados por los instructores</p>

      {/* Contadores */}
      <div className="grid-3 mb-20">
        {[
          { label: 'En Revisión', count: enRevision.length, color: '#60a5fa', bg: 'rgba(37,99,235,0.1)' },
          { label: 'Aprobados', count: aprobados.length, color: '#4ade80', bg: 'rgba(34,197,94,0.1)' },
          { label: 'Con Correcciones', count: correcciones.length, color: '#fb923c', bg: 'rgba(234,88,12,0.1)' },
        ].map((c, i) => (
          <div key={i} className="card text-center" style={{ background: c.bg, borderColor: c.color + '44' }}>
            <div className="count-number" style={{ color: c.color }}>{c.count}</div>
            <div className="text-sm text-secondary">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Búsqueda */}
      <div className="search-bar mb-16">
        <div className="search-wrap">
          <SearchIcon />
          <input className="input" placeholder="Buscar por instructor o mes..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        </div>
        <select className="select select-width-200">
          <option>Todos los periodos</option>
          <option>Febrero 2025</option>
          <option>Enero 2025</option>
        </select>
      </div>

      {/* Tabs */}
      <div className="tabs-wrap mb-20">
        <button className={`tab-btn${tab === 'revision' ? ' active' : ''}`} onClick={() => setTab('revision')}>En Revisión ({enRevision.length})</button>
        <button className={`tab-btn${tab === 'aprobados' ? ' active' : ''}`} onClick={() => setTab('aprobados')}>Aprobados ({aprobados.length})</button>
        <button className={`tab-btn${tab === 'correcciones' ? ' active' : ''}`} onClick={() => setTab('correcciones')}>Correcciones ({correcciones.length})</button>
      </div>

      {/* Lista */}
      {actual.length === 0 && (
        <div className="card empty-state-card">
          <p className="text-secondary">No hay informes en esta categoría.</p>
        </div>
      )}
      {actual.map(inf => {
        const inst = getInstructor(inf.instructorId)
        return (
          <div key={inf.id} className="card mb-14">
            <div className="flex justify-between items-start wrap gap-12">
              <div className="flex-1">
                <div className="flex items-center gap-10 mb-8 wrap">
                  <span className="instructor-name">{inst.nombre}</span>
                  <StatusBadge estado={inf.estado} />
                  {inf.diasEspera && (
                    <span className="badge badge-correccion">{inf.diasEspera} días esperando</span>
                  )}
                </div>
                <div className="flex gap-16 wrap">
                  <span className="text-sm text-secondary">🪪 {inst.cedula}</span>
                  <span className="text-sm text-secondary">📁 {inst.area}</span>
                  <span className="text-sm text-secondary">📅 {inf.mes}</span>
                  <span className="text-xs text-muted">ID: {inf.id}</span>
                </div>
                {inf.observacion && (
                  <div className="informe-inner mt-10">{inf.observacion}</div>
                )}
              </div>
              <div className="flex gap-8 wrap">
                <button className="btn btn-outline btn-sm">Ver Informe</button>
                {inf.estado === 'En Revision' && (
                  <>
                    <button className="btn btn-primary btn-sm" onClick={() => { setModalAprobar(inf); setObservacion('') }}>✓ Aprobar</button>
                    <button className="btn btn-outline-orange btn-sm" onClick={() => { setModalRechazar(inf); setObservacion('') }}>Solicitar Correcciones</button>
                  </>
                )}
              </div>
            </div>
          </div>
        )
      })}

      {/* Modal Aprobar */}
      {modalAprobar && (
        <div className="modal-overlay" onClick={() => setModalAprobar(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span className="modal-icon-success">✓</span> Aprobar Informe
            </div>
            <p className="text-sm text-secondary mb-16">
              Estás aprobando el informe <strong className="text-primary-strong">{modalAprobar.id}</strong> de{' '}
              <strong className="text-primary-strong">{getInstructor(modalAprobar.instructorId).nombre}</strong>.
            </p>
            <div className="form-group mb-16">
              <label className="form-label">Observaciones (opcional)</label>
              <textarea className="textarea" placeholder="Ingresa comentarios sobre el informe..." value={observacion} onChange={e => setObservacion(e.target.value)} />
            </div>
            <div className="flex gap-8 justify-between">
              <button className="btn btn-outline" onClick={() => setModalAprobar(null)}>Cancelar</button>
              <button className="btn btn-primary" onClick={aprobar}>Aprobar Informe</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Rechazar */}
      {modalRechazar && (
        <div className="modal-overlay" onClick={() => setModalRechazar(null)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span className="modal-icon-warning">↩</span> Solicitar Correcciones
            </div>
            <p className="text-sm text-secondary mb-16">
              Indica las correcciones necesarias para el informe <strong className="text-primary-strong">{modalRechazar.id}</strong>.
            </p>
            <div className="form-group mb-16">
              <label className="form-label">Observaciones y campos mal diligenciados *</label>
              <textarea className="textarea textarea-min-100" placeholder="Detalle los campos que requieren corrección..." value={observacion} onChange={e => setObservacion(e.target.value)} />
            </div>
            <div className="flex gap-8 justify-between">
              <button className="btn btn-outline" onClick={() => setModalRechazar(null)}>Cancelar</button>
              <button className="btn btn-outline-orange" onClick={rechazar}>Enviar Correcciones</button>
            </div>
          </div>
        </div>
      )}

      {toast && <div className="toast"><span className="toast-icon-success">✓</span> {toast}</div>}
    </div>
  )
}

const SearchIcon = () => (
  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
)

export default CoordinadorRevisar
