import './InstructorCumplimiento.css'

function InstructorCumplimiento() {
  const metricas = [
    { label: 'Tasa de Aprobación', valor: 75, color: 'progress-blue', icon: '📊', iconColor: '#60a5fa' },
    { label: 'Puntualidad', valor: 100, color: 'progress-green', icon: '⏱', iconColor: '#4ade80' },
    { label: 'Calidad', valor: 85, color: 'progress-purple', icon: '⭐', iconColor: '#c084fc' },
    { label: '1ª Revisión', valor: null, texto: '2.5d', color: 'progress-orange', icon: '🔄', iconColor: '#fb923c' },
  ]

  const evolucion = [
    { mes: 'Sep', cal: 7.5 },
    { mes: 'Oct', cal: 8.0 },
    { mes: 'Nov', cal: 7.2 },
    { mes: 'Dic', cal: 8.8 },
    { mes: 'Ene', cal: 9.5 },
    { mes: 'Feb', cal: 9.2 },
  ]
  const maxCal = 10

  return (
    <div>
      <h2 className="page-title mb-4">Mi Cumplimiento</h2>
      <p className="page-subtitle mb-24">Seguimiento de tu desempeño y calidad de informes</p>

      {/* Calificación general */}
      <div className="card card-blue mb-20 card-center-pad">
        <div className="flex-center-mb16">
          <div className="score-circle">
            <div className="score-value">9.2</div>
            <div className="score-max">/10</div>
          </div>
        </div>
        <span className="badge badge-activo badge-mb12-inline">Excelente</span>
        <p className="calificacion-title">Calificación General</p>
        <p className="text-sm text-secondary mt-4">Basado en 4 informes entregados</p>
      </div>

      {/* Métricas detalle */}
      <div className="grid-4 mb-20">
        {metricas.map((m, i) => (
          <div key={i} className="metric-card">
            <div className="flex justify-between items-center">
              <span className="metric-label">{m.label}</span>
              <span className="icon-size-20">{m.icon}</span>
            </div>
            <div className="metric-value" style={{ color: m.iconColor }}>
              {m.valor !== null ? `${m.valor}%` : m.texto}
            </div>
            {m.valor !== null ? (
              <div className="progress-wrap">
                <div className={`progress-bar ${m.color}`} style={{ width: `${m.valor}%` }} />
              </div>
            ) : (
              <p className="text-xs text-muted">Promedio de días para 1ª revisión</p>
            )}
          </div>
        ))}
      </div>

      {/* Gráfica evolución (manual con CSS bars) */}
      <div className="card mb-20">
        <p className="section-title">Evolución de Calificaciones</p>
        <div className="chart-container">
          {evolucion.map((e, i) => (
            <div key={i} className="chart-col">
              <span className="chart-label">{e.cal}</span>
              <div className="chart-bar-bg" style={{
                height: `${(e.cal / maxCal) * 130}px`
              }} />
              <span className="text-xs text-muted">{e.mes}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Distribución */}
      <div className="card">
        <p className="section-title">Distribución de Informes</p>
        {[
          { label: 'Aprobados', count: 3, total: 4, color: '#4ade80' },
          { label: 'Requiere Correcciones', count: 1, total: 4, color: '#fb923c' },
          { label: 'En Revisión', count: 0, total: 4, color: '#60a5fa' },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-12 mb-12">
            <span className="text-sm text-secondary dist-label">{item.label}</span>
            <div className="progress-wrap flex-1">
              <div className="progress-bar" style={{ width: `${(item.count / item.total) * 100}%`, background: item.color }} />
            </div>
            <span className="text-sm font-semibold dist-count" style={{ color: item.color }}>{item.count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default InstructorCumplimiento
