import { mockPlantillas } from '../data/mockData'
import './InstructorPlantillas.css'

function InstructorPlantillas() {
  const tiposColor = { PDF: '#ef4444', Excel: '#22c55e', Word: '#3b82f6', Video: '#a855f7' }

  return (
    <div>
      <h2 className="page-title mb-4">Plantillas y Documentos</h2>
      <p className="page-subtitle mb-24">Descarga los formatos oficiales y materiales de apoyo</p>

      <p className="section-title">Plantillas Oficiales</p>

      <div className="grid-2 mb-20">
        {mockPlantillas.slice(0, 4).map(p => (
          <div key={p.id} className="card">
            <div className="flex items-center gap-12 mb-12">
              <div className="plantilla-icon-box" style={{ background: `${p.color}22` }}>
                <FileTypeIcon tipo={p.tipo} color={p.color} />
              </div>
              <div className="flex-1">
                <p className="plantilla-name">{p.nombre}</p>
                <div className="flex gap-8 wrap">
                  <span className="badge badge-tipo" style={{ background: `${p.color}22`, color: p.color }}>{p.tipo}</span>
                  <span className="text-xs text-muted">{p.tamaño}</span>
                  <span className="text-xs text-muted">{p.version}</span>
                </div>
              </div>
            </div>
            <p className="text-sm text-secondary mb-16">{p.descripcion}</p>
            <div className="flex justify-between items-center">
              <span className="text-xs text-muted">Actualizado: {p.fecha}</span>
              <button className="btn btn-primary btn-sm" onClick={() => alert(`Descargando: ${p.nombre}`)}>Descargar</button>
            </div>
          </div>
        ))}
      </div>

      {/* Tutorial especial */}
      {mockPlantillas.slice(4).map(p => (
        <div key={p.id} className="card plantilla-card-special">
          <div className="flex items-center gap-16">
            <div className="plantilla-icon-special">
              <VideoIcon />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-8 mb-4">
                <p className="plantilla-special-name">{p.nombre}</p>
                <span className="badge plantilla-special-badge">{p.tipo}</span>
              </div>
              <p className="text-sm text-secondary mb-8">{p.descripcion}</p>
              <div className="flex gap-12">
                <span className="text-xs text-muted">{p.tamaño}</span>
                <span className="text-xs text-muted">{p.version}</span>
                <span className="text-xs text-muted">Actualizado: {p.fecha}</span>
              </div>
            </div>
            <button className="btn btn-primary" onClick={() => alert(`Descargando: ${p.nombre}`)}>Descargar</button>
          </div>
        </div>
      ))}

      {/* Info adicional */}
      <div className="card card-blue mt-20">
        <div className="flex items-center gap-12">
          <span className="info-icon">ℹ️</span>
          <div>
            <p className="info-title">¿Necesitas una versión anterior?</p>
            <p className="text-sm text-secondary">Contacta a coordinación para acceder a versiones históricas de los formatos.</p>
            <p className="text-xs text-muted mt-4">coordinacion@cgdssyamboro.sena.edu.co</p>
          </div>
        </div>
      </div>
    </div>
  )
}

const FileTypeIcon = ({ tipo, color }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/>
  </svg>
)
const VideoIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2">
    <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
  </svg>
)

export default InstructorPlantillas
