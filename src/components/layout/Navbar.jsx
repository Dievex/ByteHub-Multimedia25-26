import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Gamepad2, Menu, X, LogIn, LogOut } from 'lucide-react'

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const navigate = useNavigate()
  
  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null')
  const isAdmin = userInfo?.isAdmin

  const handleLogout = () => {
    localStorage.removeItem('userInfo')
    navigate('/')
    window.location.reload()
  }

  return (
    <nav className="fixed w-full z-50 bg-bytehub-dark/90 backdrop-blur-md border-b border-bytehub-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <Gamepad2 className="h-8 w-8 text-bytehub-green" />
            <span className="text-2xl font-bold tracking-tighter text-bytehub-green">ByteHub</span>
          </Link>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <Link to="/" className="hover:text-bytehub-green transition-colors px-3 py-2 rounded-md text-sm font-medium">Inicio</Link>
              <Link to="/news" className="hover:text-bytehub-green transition-colors px-3 py-2 rounded-md text-sm font-medium">Noticias</Link>
              {isAdmin && (
                <Link to="/upload" className="bg-bytehub-green text-black hover:bg-bytehub-accent transition-colors px-4 py-2 rounded-md text-sm font-bold">Subir Contenido</Link>
              )}
              {userInfo ? (
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  <LogOut className="h-4 w-4" />
                  Salir
                </button>
              ) : (
                <Link 
                  to="/login"
                  className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors text-sm font-medium"
                >
                  <LogIn className="h-4 w-4" />
                  Admin
                </Link>
              )}
            </div>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-white focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-bytehub-gray border-b border-gray-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="text-gray-300 hover:text-bytehub-green block px-3 py-2 rounded-md text-base font-medium">Inicio</Link>
            <Link to="/news" className="text-gray-300 hover:text-bytehub-green block px-3 py-2 rounded-md text-base font-medium">Noticias</Link>
            {isAdmin && (
              <Link to="/upload" className="text-bytehub-green font-bold block px-3 py-2 rounded-md text-base">Subir Contenido</Link>
            )}
            {userInfo ? (
                <button 
                  onClick={handleLogout}
                  className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium w-full text-left"
                >
                  Cerrar Sesión
                </button>
              ) : (
                <Link 
                  to="/login"
                  className="text-gray-300 hover:text-white block px-3 py-2 rounded-md text-base font-medium"
                >
                  Iniciar Sesión
                </Link>
              )}
          </div>
        </div>
      )}
    </nav>
  )
}
