import { Link, useNavigate } from 'react-router-dom'
import { mediaPath } from '../utils/media.js'
import { useState, useEffect } from 'react'
import { useCart } from '../context/CartContext.jsx'
import { ShoppingCart } from 'lucide-react'
import LoginModal from './LoginModal.jsx'

export default function Navbar() {
  const { cantidadTotal } = useCart()
  const [scrolled, setScrolled] = useState(false)
  const [showLogin, setShowLogin] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const alScrollear = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', alScrollear)
    return () => window.removeEventListener('scroll', alScrollear)
  }, [])

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: scrolled
          ? 'rgba(250,127,25,.55)'
          : 'rgba(250,127,25,1)',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: '1px solid rgba(30,58,95,.15)',
        transition: 'background .3s ease, backdrop-filter .3s ease'
      }}
    >
      <div
        className="wrap"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 0'
        }}
      >
        {/* LOGO */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center' }}> Apolo Vibes 3D
        </Link>

        <nav
          style={{
            display: 'flex',
            gap: 36,
            fontSize: 14,
            color: '#FBF7EE'
          }}
        >
          <Link to="/categorias">Categorías</Link>
          <Link to="/cotizar">Cotiza tu producto</Link>
          <Link to="/">Nosotros</Link>
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <Link to="/carrito" className="cart-icon" aria-label="Carrito" style={{ color: '#FBF7EE' }}>
            <ShoppingCart size={24} />
            {cantidadTotal > 0 && (
              <span className="cart-badge">{cantidadTotal}</span>
            )}
          </Link>
          <button onClick={() => setShowLogin(true)}
            aria-label="Mi cuenta" style={{
              display: 'inline-flex', alignItems: 'center', background: 'none',
              border: 'none', cursor: 'pointer', padding: 0,
            }}>
            <img src={mediaPath('user.png')} alt="" style={{ width: 24, height: 24, filter: 'brightness(0) invert(1)' }} />
          </button>
        </div>
      </div>

      {showLogin && (
        <LoginModal onClose={() => setShowLogin(false)} onLogin={() => { setShowLogin(false), navigate('/admin') }} />
      )}
    </header>
  )
}