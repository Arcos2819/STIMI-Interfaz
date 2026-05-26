import { useState } from 'react'
import { mockInformes, mockInstructores } from '../data/mockData'

function StatusBadge({ estado }) {
  const map = { 'Aprobado': 'badge-aprobado', 'En Revision': 'badge-revision', 'Requiere Correcciones': 'badge-correccion' }
  return <span className={`badge ${map[estado] || 'badge-pendiente'}`}>{estado}</span>
}

function CoordinadorHistorial() {
  const [busqueda, setBusqueda] = useState('')
  const [filtroInstructor, setFiltroInstructor] = useState('Todos')
  const [filtroMes, setFiltroMes] = useState('Todos')

  const getInstructor = (id) => mockInstructores.find(i => i.id === id) || {}

  const filtrados = mockInformes.filter(i => {
    const inst = getInstructor(i.instructorId)
    const matchB = !busqueda || (inst.nombre || '').toLowerCase().includes(busqueda.toLowerCase()) || i.mes.toLowerCase().includes(busqueda.toLowerCase()) || i.id.toLowerCase().includes(busqueda.toLowerCase())
    const matchI = filtroInstructor === 'Todos' || String(i.instructorId) === filtroInstructor
    const matchM = filtroMes === 'Todos' || i.mes.includes(filtroMes)
    return matchB && matchI && matchM
  })

  // Agrupar por año
  const porAño = {}
  filtrados.forEach(i => {
    const año = i.mes.split(' ')[1] || '2025'
    if (!porAño[año]) porAño[año] = []
    porAño[año].push(i)
  })

  return (
    <div>
      <h2 className="page-title mb-4">Historial General</h2>
      <p className="page-subtitle mb-20">Consulta el historial de todos los informes del sistema</p>

      {/* Filtros */}
      <div className="search-bar mb-20">
        <div className="search-wrap">
          <SearchIcon />
          <input className="input" placeholder="Buscar por instructor, mes o ID..." value={busqueda} onChange={e => setBusqueda(e.target.value)} />
        </div>
        <select className="select" style={{ width: 200 }} value={filtroInstructor} onChange={e => setFiltroInstructor(e.target.value)}>
          <option value="Todos">Todos los instructores</option>
          {mockInstructores.map(i => <option key={i.id} value={String(i.id)}>{i.nombre.split(' ')[0]} {i.nombre.split(' ')[1]}</option>)}
        </select>
        <select className="select" style={{ width: 180 }} value={filtroMes} onChange={e => setFiltroMes(e.target.value)}>
          <option value="Todos">Todos los meses</option>
          {['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'].map(m => <option key={m}>{m}</option>)}
        </select>
        <button className="btn btn-primary btn-sm" onClick={() => alert('Exportando historial...')}>Exportar Historial</button>
      </div>

      {/* Resumen */}
      <div className="grid-4 mb-20">
        {[
          { label: 'Total', v: mockInformes.length, c: '#60a5fa' },
          { label: 'Aprobados', v: mockInformes.filter(i => i.estado === 'Aprobado').length, c: '#4ade80' },
          { label: 'En Revisión', v: mockInformes.filter(i => i.estado === 'En Revision').length, c: '#60a5fa' },
          { label: 'Con Correcciones', v: mockInformes.filter(i => i.estado === 'Requiere Correcciones').length, c: '#fb923c' },
        ].map((s, i) => (
          <div key={i} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: s.c }}>{s.v}</div>
            <div className="text-sm text-secondary">{s.label}</div>
          </div>
        ))}
      </div>

      {filtrados.length === 0 && (
        <div className="card" style={{ textAlign: 'center', padding: 40 }}>
          <p className="text-secondary">No se encontraron registros con los filtros aplicados.</p>
        </div>
      )}

      {Object.keys(porAño).sort((a, b) => b - a).map(año => (
        <div key={año} className="mb-20">
          <div className="flex items-center gap-12 mb-12">
            <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--text-primary)' }}>{año}</span>
            <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
            <span className="text-xs text-muted">{porAño[año].length} informe(s)</span>
          </div>
          {porAño[año].map(inf => {
            const inst = getInstructor(inf.instructorId)
            return (
              <div key={inf.id} className="card mb-10" style={{ padding: '14px 18px' }}>
                <div className="flex justify-between items-center wrap gap-8 mb-6">
                  <div className="flex items-center gap-10 wrap">
                    <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-primary)' }}>{inf.mes}</span>
                    <StatusBadge estado={inf.estado} />
                    <span className="text-sm text-secondary">· {inst.nombre}</span>
                  </div>
                  <div className="flex gap-8">
                    {inf.fechaEntrega && <span className="text-xs text-muted">{inf.fechaEntrega}</span>}
                    <button className="btn btn-outline btn-sm">Descargar</button>
                  </div>
                </div>
                <p className="text-xs text-muted">ID: {inf.id} · Área: {inst.area}</p>
                {inf.revisadoPor && <p className="text-xs text-secondary mt-4">Revisado por: {inf.revisadoPor}</p>}
                {inf.observacion && <div className="informe-inner mt-8" style={{ fontSize: 12 }}>{inf.observacion}</div>}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

const SearchIcon = () => <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>

export default CoordinadorHistorial
