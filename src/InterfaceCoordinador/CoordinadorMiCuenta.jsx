import { useState } from 'react'
import './CoordinadorMiCuenta.css'

const coordData = {
  nombre: 'Wilson Martínez',
  rol: 'Coordinadora Académica',
  email: 'coordinacion@sena.edu.co',
  cedula: '52987654',
  telefono: '+57 301 456 7890',
}

function CoordinadorMiCuenta() {
  const [datos, setDatos] = useState(coordData)
  const [editando, setEditando] = useState(false)
  const [temp, setTemp] = useState(coordData)
  const [toast, setToast] = useState('')
  const [notifConfig, setNotifConfig] = useState({
    resumenDiario: true,
    alertaEspera: true,
    estadisticasSemanal: false,
  })

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const guardar = () => {
    setDatos(temp)
    setEditando(false)
    showToast('Perfil actualizado correctamente.')
  }

  const toggleNotif = (key) => {
    setNotifConfig(prev => ({ ...prev, [key]: !prev[key] }))
    showToast('Configuración guardada.')
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-24 wrap gap-12">
        <div>
          <h2 className="page-title">Mi Cuenta</h2>
          <p className="page-subtitle">Gestiona tu información y configuración del sistema</p>
        </div>
        {!editando ? (
          <button className="btn btn-primary" onClick={() => setEditando(true)}>Editar Perfil</button>
        ) : (
          <div className="flex gap-8">
            <button className="btn btn-outline" onClick={() => { setTemp(datos); setEditando(false) }}>Cancelar</button>
            <button className="btn btn-primary" onClick={guardar}>Guardar Cambios</button>
          </div>
        )}
      </div>

      {/* Avatar */}
      <div className="card mb-20 avatar-card">
        <div className="avatar-icon">
          {datos.nombre.split(' ').slice(0, 2).map(w => w[0]).join('')}
        </div>
        <div className="avatar-info">
          <p className="avatar-name">{datos.nombre}</p>
          <p className="text-sm text-secondary">{datos.rol}</p>
        </div>
        <span className="badge badge-activo">Activo</span>
      </div>

      {/* Datos personales */}
      <div className="card mb-20">
        <p className="section-title">Información Personal</p>
        <div className="grid-2 form-grid-gap">
          <div className="form-group">
            <label className="form-label">Nombre Completo</label>
            <input className={`input${!editando ? ' readonly-input' : ''}`} readOnly={!editando}
              value={editando ? temp.nombre : datos.nombre}
              onChange={e => setTemp({ ...temp, nombre: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Rol</label>
            <input className="input readonly-input" readOnly value={datos.rol} />
          </div>
          <div className="form-group">
            <label className="form-label">Correo Institucional</label>
            <input className={`input${!editando ? ' readonly-input' : ''}`} readOnly={!editando}
              value={editando ? temp.email : datos.email}
              onChange={e => setTemp({ ...temp, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Cédula</label>
            <input className="input readonly-input" readOnly value={datos.cedula} />
          </div>
          <div className="form-group">
            <label className="form-label">Teléfono</label>
            <input className={`input${!editando ? ' readonly-input' : ''}`} readOnly={!editando}
              value={editando ? temp.telefono : datos.telefono}
              onChange={e => setTemp({ ...temp, telefono: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Configuración de notificaciones */}
      <div className="card mb-20">
        <p className="section-title">Configuración de Reportes y Notificaciones</p>
        <div className="toggle-wrap">
          <div>
            <p className="notif-title">Recibir resumen diario de informes pendientes</p>
            <p className="text-xs text-muted">Recibirás un correo cada día con los informes por revisar</p>
          </div>
          <label className="switch">
            <input type="checkbox" checked={notifConfig.resumenDiario} onChange={() => toggleNotif('resumenDiario')} />
            <span className="slider"></span>
          </label>
        </div>
        <div className="toggle-wrap">
          <div>
            <p className="notif-title">Alertas de informes con más de 2 días en espera</p>
            <p className="text-xs text-muted">Recibe notificación cuando un informe lleva mucho tiempo sin revisar</p>
          </div>
          <label className="switch">
            <input type="checkbox" checked={notifConfig.alertaEspera} onChange={() => toggleNotif('alertaEspera')} />
            <span className="slider"></span>
          </label>
        </div>
        <div className="toggle-wrap">
          <div>
            <p className="notif-title">Correo semanal de estadísticas</p>
            <p className="text-xs text-muted">Resumen semanal del estado general del sistema</p>
          </div>
          <label className="switch">
            <input type="checkbox" checked={notifConfig.estadisticasSemanal} onChange={() => toggleNotif('estadisticasSemanal')} />
            <span className="slider"></span>
          </label>
        </div>
      </div>

      {/* Seguridad */}
      <div className="card mb-20">
        <p className="section-title">Seguridad</p>
        {[
          { label: 'Cambiar Contraseña', desc: 'Actualiza tu contraseña de acceso al sistema', btn: 'Cambiar' },
          { label: 'Historial de Actividad', desc: 'Revisa las acciones realizadas en el sistema', btn: 'Ver' },
        ].map((item, i) => (
          <div key={i} className="flex justify-between items-center security-item">
            <div>
              <p className="security-title">{item.label}</p>
              <p className="text-xs text-muted">{item.desc}</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => showToast(`${item.label}...`)}>{item.btn}</button>
          </div>
        ))}
      </div>

      {toast && <div className="toast"><span className="toast-icon">✓</span> {toast}</div>}
    </div>
  )
}

export default CoordinadorMiCuenta
