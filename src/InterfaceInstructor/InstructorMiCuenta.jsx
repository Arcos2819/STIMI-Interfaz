import { useState } from 'react'
import './InstructorMiCuenta.css'

const instructorData = {
  nombre: 'María Fernanda López Ruiz',
  cedula: '1023456789',
  email: 'maria.lopez@sena.edu.co',
  telefono: '+57 310 234 5678',
  direccion: 'Calle 5 #12-34, Pitalito, Huila',
  banco: 'Davivienda',
  tipoCuenta: 'Ahorros',
  numeroCuenta: '****5678',
}

function InstructorMiCuenta() {
  const [editando, setEditando] = useState(false)
  const [datos, setDatos] = useState(instructorData)
  const [temp, setTemp] = useState(instructorData)
  const [toast, setToast] = useState('')

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(''), 3000) }

  const guardar = () => {
    setDatos(temp)
    setEditando(false)
    showToast('Perfil actualizado correctamente.')
  }

  const cancelar = () => {
    setTemp(datos)
    setEditando(false)
  }

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-24 wrap gap-12">
        <div>
          <h2 className="page-title">Mi Cuenta</h2>
          <p className="page-subtitle">Gestiona tu información personal y preferencias</p>
        </div>
        {!editando ? (
          <button className="btn btn-primary" onClick={() => setEditando(true)}>Editar Perfil</button>
        ) : (
          <div className="flex gap-8">
            <button className="btn btn-outline" onClick={cancelar}>Cancelar</button>
            <button className="btn btn-primary" onClick={guardar}>Guardar Cambios</button>
          </div>
        )}
      </div>

      {/* Avatar y nombre */}
      <div className="card mb-20 micuenta-avatar-card">
        <div className="micuenta-avatar">
          {datos.nombre.split(' ').slice(0, 2).map(w => w[0]).join('')}
        </div>
        <div className="micuenta-avatar-info">
          <p className="micuenta-avatar-name">{datos.nombre}</p>
          <p className="text-sm text-secondary">Instructor · CGDSS Yamboro</p>
        </div>
        <span className="badge badge-activo">Activo</span>
      </div>

      {/* Información personal */}
      <div className="card mb-20">
        <p className="section-title">Información Personal</p>
        <div className="grid-2 micuenta-grid-gap">
          <div className="form-group">
            <label className="form-label">Nombre Completo</label>
            <input className={`input${!editando ? ' readonly-input' : ''}`} readOnly={!editando}
              value={editando ? temp.nombre : datos.nombre}
              onChange={e => setTemp({ ...temp, nombre: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Cédula de Ciudadanía</label>
            <input className="input readonly-input" readOnly value={datos.cedula} />
          </div>
          <div className="form-group">
            <label className="form-label">Correo Institucional</label>
            <input className={`input${!editando ? ' readonly-input' : ''}`} readOnly={!editando}
              value={editando ? temp.email : datos.email}
              onChange={e => setTemp({ ...temp, email: e.target.value })} />
          </div>
          <div className="form-group">
            <label className="form-label">Teléfono</label>
            <input className={`input${!editando ? ' readonly-input' : ''}`} readOnly={!editando}
              value={editando ? temp.telefono : datos.telefono}
              onChange={e => setTemp({ ...temp, telefono: e.target.value })} />
          </div>
          <div className="form-group micuenta-full-width">
            <label className="form-label">Dirección</label>
            <input className={`input${!editando ? ' readonly-input' : ''}`} readOnly={!editando}
              value={editando ? temp.direccion : datos.direccion}
              onChange={e => setTemp({ ...temp, direccion: e.target.value })} />
          </div>
        </div>
      </div>

      {/* Información bancaria */}
      <div className="card mb-20">
        <p className="section-title">Información Bancaria</p>
        <div className="grid-3 micuenta-grid-gap">
          <div className="form-group">
            <label className="form-label">Banco</label>
            <input className="input readonly-input" readOnly value={datos.banco} />
          </div>
          <div className="form-group">
            <label className="form-label">Tipo de Cuenta</label>
            <input className="input readonly-input" readOnly value={datos.tipoCuenta} />
          </div>
          <div className="form-group">
            <label className="form-label">Número de Cuenta</label>
            <input className="input readonly-input" readOnly value={datos.numeroCuenta} />
          </div>
        </div>
        <p className="text-xs text-muted mt-8">Por seguridad, solo se muestran los últimos 4 dígitos de la cuenta.</p>
      </div>

      {/* Seguridad */}
      <div className="card mb-20">
        <p className="section-title">Seguridad y Privacidad</p>
        {[
          { label: 'Cambiar Contraseña', desc: 'Actualiza tu contraseña de acceso', btn: 'Cambiar' },
          { label: 'Notificaciones por Email', desc: 'Gestiona qué notificaciones recibes', btn: 'Configurar' },
          { label: 'Historial de Actividad', desc: 'Revisa tu actividad reciente en el sistema', btn: 'Ver' },
        ].map((item, i) => (
          <div key={i} className="flex justify-between items-center micuenta-security-item">
            <div>
              <p className="micuenta-security-label">{item.label}</p>
              <p className="text-xs text-muted">{item.desc}</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => showToast(`${item.label}...`)}>{item.btn}</button>
          </div>
        ))}
      </div>

      {/* Banner contacto */}
      <div className="card card-blue">
        <p className="micuenta-banner-title">
          ¿Necesitas actualizar información sensible?
        </p>
        <p className="text-sm text-secondary mb-12">
          Para cambios en datos como cédula, área de trabajo o información bancaria completa, contacta al departamento administrativo.
        </p>
        <p className="text-sm text-blue">📧 coordinacion@cgdssyamboro.sena.edu.co</p>
        <p className="text-sm text-blue mt-4">📞 (608) 836-1234 Ext. 201</p>
      </div>

      {toast && <div className="toast"><span className="micuenta-toast-icon">✓</span> {toast}</div>}
    </div>
  )
}

export default InstructorMiCuenta
