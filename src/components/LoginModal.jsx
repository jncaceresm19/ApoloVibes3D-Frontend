import { useState } from 'react'

const overlayStyle = {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,.55)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 9999, backdropFilter: 'blur(4px)',
}

const modalStyle = {
    background: 'var(--surface)', borderRadius: 16, padding: '36px 32px',
    width: '100%', maxWidth: 380, boxShadow: '0 20px 60px rgba(0,0,0,.3)',
    position: 'relative',
}

export default function LoginModal({ onClose, onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email || !password) {
            setError('Completa todos los campos')
            return
        }
        if (onLogin) onLogin({ email })
        onClose()
    }

    return (
        <div style={overlayStyle} onClick={onClose}>
            <div
                style={modalStyle}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    style={{
                        position: 'absolute', top: 12, right: 14, background: 'none',
                        border: 'none', color: 'var(--text-dim)', fontSize: 20, cursor: 'pointer',
                    }}
                >
                    &times;
                </button>

                <h2 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 700, color: 'var(--text)' }}>
                    Iniciar sesion
                </h2>
                <p style={{ margin: '0 0 20px', fontSize: 13, color: 'var(--text-dim)' }}>
                    Ingresa tus credenciales para acceder al panel
                </p>

                <form onSubmit={handleSubmit}>
                    <input
                        autoFocus
                        type="email"
                        placeholder="Correo electronico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        style={{
                            width: '100%', padding: '10px 14px', borderRadius: 8,
                            border: '1px solid var(--line)', background: 'var(--bg)',
                            color: 'var(--text)', fontSize: 14, outline: 'none',
                            marginBottom: 14, boxSizing: 'border-box',
                        }}
                    />
                    <input
                        type="password"
                        placeholder="Contrasena"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        style={{
                            width: '100%', padding: '10px 14px', borderRadius: 8,
                            border: '1px solid var(--line)', background: 'var(--bg)',
                            color: 'var(--text)', fontSize: 14, outline: 'none',
                            marginBottom: 14, boxSizing: 'border-box',
                        }}
                    />
                    {error && (
                        <p style={{ color: '#ef4444', fontSize: 12, margin: '0 0 10px' }}>{error}</p>
                    )}
                    <button
                        type="submit"
                        style={{
                            width: '100%', padding: '11px 0', borderRadius: 10, border: 'none',
                            background: 'var(--accent)', color: '#fff', fontSize: 14, fontWeight: 600,
                            cursor: 'pointer', marginTop: 4,
                        }}
                    >
                        Entrar
                    </button>
                </form>
            </div>
        </div>
    )
}
