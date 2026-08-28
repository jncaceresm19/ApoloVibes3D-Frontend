import { useState, useLayoutEffect } from 'react'
import { mediaPath } from '../utils/media.js'
import { createPortal } from 'react-dom'

const overlayStyle = {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,.55)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 9999, backdropFilter: 'blur(4px)', padding: 20,
}

const modalStyle = {
    background: 'var(--surface)', borderRadius: 20,
    width: '100%', maxWidth: 780, maxHeight: '90vh', boxShadow: '0 20px 60px rgba(0,0,0,.3)',
    position: 'relative', display: 'flex', overflow: 'hidden',
}

const inputStyle = {
    width: '100%', padding: '11px 14px', borderRadius: 10,
    border: '1px solid var(--line)', background: 'var(--bg)',
    color: 'var(--text)', fontSize: 14, outline: 'none',
    boxSizing: 'border-box',
}

export default function LoginModal({ onClose, onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [mostrarPassword, setMostrarPassword] = useState(false)
    const [error, setError] = useState('')

    useLayoutEffect(() => {
        const scrollY = window.scrollY
        document.body.style.position = 'fixed'
        document.body.style.top = `-${scrollY}px`
        document.body.style.width = '100%'
        document.body.style.overflow = 'hidden'
        return () => {
            document.body.style.position = ''
            document.body.style.top = ''
            document.body.style.width = ''
            document.body.style.overflow = ''
            window.scrollTo(0, scrollY)
        }
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email || !password) {
            setError('Completa todos los campos')
            return
        }
        setError('')
        if (onLogin) onLogin({ email })
        onClose()
    }

    return createPortal(
        <div style={overlayStyle} onClick={onClose}>
            <div
                style={modalStyle}
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    aria-label="Cerrar"
                    style={{
                        position: 'absolute', top: 16, right: 18, background: 'none',
                        border: 'none', color: 'var(--text-dim)', fontSize: 20, cursor: 'pointer',
                        zIndex: 2, lineHeight: 1,
                    }}
                >
                    &times;
                </button>

                {/* Columna izquierda: formulario */}
                <div style={{ flex: 1, padding: '44px 40px', minWidth: 0 }}>
                    <p
                        style={{
                            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16,
                            color: 'var(--accent)', margin: '0 0 6px',
                        }}
                    >
                        Apolo Vibes 3D
                    </p>
                    <h2 style={{ margin: '0 0 24px', fontSize: 24, fontWeight: 700, color: 'var(--text)', fontFamily: 'var(--font-display)' }}>
                        Iniciar sesion
                    </h2>

                    <form onSubmit={handleSubmit}>
                        <label style={{ fontSize: 12, color: 'var(--text-dim)', display: 'block', marginBottom: 6 }}>
                            Correo electronico
                        </label>
                        <input
                            autoFocus
                            type="email"
                            placeholder="tucorreo@correo.cl"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ ...inputStyle, marginBottom: 14 }}
                        />

                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                            <label style={{ fontSize: 12, color: 'var(--text-dim)' }}>Contraseña</label>
                        </div>
                        <div style={{ position: 'relative', marginBottom: 18 }}>
                            <input
                                type={mostrarPassword ? 'text' : 'password'}
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{ ...inputStyle, paddingRight: 40 }}
                            />
                            <span
                                style={{
                                    fontSize: 11,
                                    color: 'var(--accent)',
                                    cursor: 'pointer',
                                    display: 'block',
                                    textAlign: 'center',
                                    marginTop: 12,
                                }}
                            >
                                ¿Olvidaste tu contraseña?
                            </span>
                            <button
                                type="button"
                                onClick={() => setMostrarPassword((v) => !v)}
                                aria-label={mostrarPassword ? 'Ocultar contrasena' : 'Mostrar contrasena'}
                                style={{
                                    position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)',
                                    background: 'none', border: 'none', color: 'var(--text-dim)',
                                    fontSize: 12, cursor: 'pointer',
                                }}
                            >
                                {mostrarPassword ? 'Ocultar' : 'Ver'}
                            </button>
                        </div>

                        {error && (
                            <p style={{ color: '#ef4444', fontSize: 12, margin: '0 0 14px' }}>{error}</p>
                        )}

                        <button
                            type="submit"
                            style={{
                                width: '100%', padding: '13px 0', borderRadius: 10, border: 'none',
                                background: 'var(--accent)', color: '#0B0D10', fontSize: 14, fontWeight: 600,
                                cursor: 'pointer', marginBottom: 20, display: 'flex', alignItems: 'center',
                                justifyContent: 'center', gap: 8, transition: 'opacity .2s',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.opacity = '.9')}
                            onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
                        >
                            Entrar <span>→</span>
                        </button>
                    </form>

                    <p style={{ fontSize: 12, color: 'var(--text-dim)', textAlign: 'center', margin: '0 0 14px' }}>
                        o continua con
                    </p>

                    <div style={{ display: 'flex', gap: 10, marginBottom: 22 }}>
                        {['Google', 'Facebook'].map((proveedor) => (
                            <button
                                key={proveedor}
                                type="button"
                                aria-label={`Continuar con ${proveedor}`}
                                style={{
                                    flex: 1, border: '1px solid var(--line)', borderRadius: 10,
                                    padding: '11px 0', background: 'transparent', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'var(--text-dim)', fontSize: 12,
                                }}
                            >
                                {proveedor[0]}
                            </button>
                        ))}
                    </div>

                    <p style={{ fontSize: 12, color: 'var(--text-dim)', textAlign: 'center', margin: 0 }}>
                        No tienes cuenta?{' '}
                        <span style={{ color: 'var(--accent)', fontWeight: 600, cursor: 'pointer' }}>
                            Registrate gratis
                        </span>
                    </p>
                </div>

                <div
                    className="login-visual"
                    style={{
                        flex: 1, background: 'linear-gradient(180deg, #ffffff 73%, var(--accent) 100%)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        padding: 40, minWidth: 260,
                    }}
                >
                    <div style={{ textAlign: 'center' }}>
                        <div
                            style={{
                                width: 250, height: 250, margin: '0 auto 20px', borderRadius: 24,
                                background: 'rgba(255, 255, 255, 0)', display: 'flex',
                                alignItems: 'center', justifyContent: 'center', position: 'relative'
                            }}
                        >
                            <img
                                src={mediaPath('apolo-vibes-logo.png')}
                                alt=""
                                aria-hidden="true"
                                style={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'contain',
                                    objectPosition: 'center',
                                }}
                                fetchpriority="high"
                            />

                        </div>
                        <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 18, color: '#E8863E', margin: '0 0 8px' }}>
                            Ideas hechas realidad
                        </p>
                        <p style={{ fontSize: 13, color: '#1E3A5F', fontWeight: 700, maxWidth: 200, margin: '0 auto', lineHeight: 1.5 }}>
                            Impresion 3D a tu medida, con la energia de Apolo Vibes
                        </p>
                    </div>
                </div>
            </div>
        </div>,
        document.body
    )
}