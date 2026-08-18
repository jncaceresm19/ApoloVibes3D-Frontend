import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'

const itemStyle = ({ isActive }) => ({
  display: 'block', padding: '10px 12px', borderRadius: 8, fontSize: 13, marginBottom: 2,
  color: isActive ? 'var(--accent)' : 'var(--text-dim)',
  background: isActive ? 'var(--accent-soft)' : 'transparent',
  fontWeight: isActive ? 600 : 400,
  textDecoration: 'none',
})

const sidebarBtnStyle = {
  display: 'block', width: '100%', padding: '10px 12px', borderRadius: 8, fontSize: 13,
  marginBottom: 2, color: '#ef4444', background: 'transparent', border: 'none',
  textAlign: 'left', cursor: 'pointer', fontWeight: 500,
}

function ConfirmModal({ onConfirm, onCancel }) {
  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 9999, backdropFilter: 'blur(4px)',
      }}
      onClick={onCancel}
    >
      <div
        style={{
          background: 'var(--surface)', borderRadius: 16, padding: '32px 28px',
          width: '100%', maxWidth: 360, boxShadow: '0 20px 60px rgba(0,0,0,.3)',
          textAlign: 'center',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ fontSize: 36, marginBottom: 12 }}>&#128682;</div>
        <h3 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 700, color: 'var(--text)' }}>
          Cerrar sesion
        </h3>
        <p style={{ margin: '0 0 22px', fontSize: 13, color: 'var(--text-dim)' }}>
          Vas a salir del panel de administracion. Seguro?
        </p>
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            onClick={onCancel}
            style={{
              flex: 1, padding: '10px 0', borderRadius: 10, border: '1px solid var(--line)',
              background: 'transparent', color: 'var(--text)', fontSize: 13, fontWeight: 500,
              cursor: 'pointer',
            }}
          >
            No, quedarme
          </button>
          <button
            onClick={onConfirm}
            style={{
              flex: 1, padding: '10px 0', borderRadius: 10, border: 'none',
              background: '#ef4444', color: '#fff', fontSize: 13, fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Si, salir
          </button>
        </div>
      </div>
    </div>
  )
}

export default function AdminLayout() {
  const [showConfirm, setShowConfirm] = useState(false)
  const navigate = useNavigate()

  const handleLogout = () => {
    setShowConfirm(false)
    navigate('/')
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '238px 1fr', minHeight: '100vh' }}>
      <aside style={{
        background: 'var(--surface)', borderRight: '1px solid var(--line)',
        padding: '24px 18px', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 17, padding: '6px 10px 28px' }}>
          Forma3D
        </div>

        <nav style={{ flex: 1 }}>
          <NavLink to="/admin" end style={itemStyle}>Dashboard</NavLink>
          <NavLink to="/admin/pedidos" style={itemStyle}>Pedidos</NavLink>
          <NavLink to="/admin/productos" style={itemStyle}>Productos</NavLink>
          <NavLink to="/admin/inventario" style={itemStyle}>Inventario</NavLink>
          <NavLink to="/admin/cotizaciones" style={itemStyle}>Cotizaciones</NavLink>
        </nav>

        <button
          style={sidebarBtnStyle}
          onClick={() => { console.log('click logout'); setShowConfirm(true) }}
        >
          Cerrar sesion
        </button>
      </aside>

      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <header style={{
          display: 'flex', alignItems: 'center', justifyContent: 'flex-end',
          padding: '16px 34px', borderBottom: '1px solid var(--line)',
          background: 'var(--surface)',
        }}>
          <button
            title="Iniciar sesion"
            style={{
              width: 36, height: 36, borderRadius: '50%', border: '1px solid var(--line)',
              background: 'var(--bg)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', cursor: 'pointer', color: 'var(--text-dim)',
              transition: 'border-color .2s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--accent)'}
            onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--line)'}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </header>

        <main style={{ padding: '28px 34px', flex: 1 }}>
          <Outlet />
        </main>
      </div>

      {showConfirm && <ConfirmModal onConfirm={handleLogout} onCancel={() => setShowConfirm(false)} />}
    </div>
  )
}
