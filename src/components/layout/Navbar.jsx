import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LogIn,
  LogOut,
  PenLine,
  Search,
  Terminal,
  Sun,
  Moon,
} from "lucide-react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");
  const isAdmin = userInfo?.isAdmin;

  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("theme") || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") {
      root.classList.add("light");
      root.classList.remove("dark");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/");
    window.location.reload();
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (q) {
      navigate(`/news?q=${encodeURIComponent(q)}`);
      setSearchOpen(false);
      setSearchQuery("");
    }
  };

  return (
    <nav className="sticky top-0 z-50 bg-bg/90 backdrop-blur-md border-b border-border">
      {/* Top accent line */}
      <div className="h-0.5 bg-linear-to-r from-transparent via-accent to-transparent opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 no-underline group">
            <div className="w-8 h-8 bg-accent/10 border border-accent/30 rounded-md flex items-center justify-center group-hover:bg-accent/20 transition-colors">
              <Terminal className="h-4 w-4 text-accent" strokeWidth={2.5} />
            </div>
            <span className="text-base font-semibold text-text tracking-tight">
              ByteHub
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-5">
            <div className="flex items-center gap-1">
              <Link
                to="/"
                className="text-sm text-text-secondary hover:text-text px-3 py-1.5 rounded-md hover:bg-elevated no-underline transition-colors"
              >
                Inicio
              </Link>
              <Link
                to="/news"
                className="text-sm text-text-secondary hover:text-text px-3 py-1.5 rounded-md hover:bg-elevated no-underline transition-colors"
              >
                Noticias
              </Link>
              <Link
                to="/map"
                className="text-sm text-text-secondary hover:text-text px-3 py-1.5 rounded-md hover:bg-elevated no-underline transition-colors"
              >
                Mapa
              </Link>
              <Link
                to="/multimedia"
                className="text-sm text-text-secondary hover:text-text px-3 py-1.5 rounded-md hover:bg-elevated no-underline transition-colors"
              >
                Multimedia
              </Link>
              <Link
                to="/about"
                className="text-sm text-text-secondary hover:text-text px-3 py-1.5 rounded-md hover:bg-elevated no-underline transition-colors"
              >
                Quiénes Somos
              </Link>
            </div>

            <div className="w-px h-5 bg-border" />

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="text-text-tertiary hover:text-accent bg-transparent border border-border hover:border-accent/30 p-2 rounded-md cursor-pointer transition-colors"
              title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={2} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={2} />
              )}
            </button>

            {/* Search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="text-text-tertiary hover:text-accent bg-transparent border border-border hover:border-accent/30 p-2 rounded-md cursor-pointer transition-colors"
              title="Buscar"
            >
              <Search className="h-4 w-4" strokeWidth={2} />
            </button>

            {isAdmin && (
              <Link
                to="/upload"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-white bg-accent hover:bg-accent-hover px-3.5 py-2 rounded-md no-underline transition-colors"
              >
                <PenLine className="h-3.5 w-3.5" strokeWidth={2} />
                Publicar
              </Link>
            )}
            {userInfo ? (
              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text px-3 py-1.5 rounded-md hover:bg-elevated cursor-pointer bg-transparent border-none transition-colors"
              >
                <LogOut className="h-3.5 w-3.5" strokeWidth={2} />
                Salir
              </button>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text px-3 py-1.5 rounded-md hover:bg-elevated no-underline transition-colors"
              >
                <LogIn className="h-3.5 w-3.5" strokeWidth={2} />
                Admin
              </Link>
            )}
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-text-secondary hover:text-text bg-transparent border-none p-2 cursor-pointer transition-colors"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" strokeWidth={2} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Search bar (expandable + functional) */}
      {searchOpen && (
        <div className="border-t border-border bg-surface animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <form onSubmit={handleSearch} className="flex items-center gap-3">
              <Search
                className="h-4 w-4 text-text-tertiary shrink-0"
                strokeWidth={2}
              />
              <input
                autoFocus
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar noticias..."
                className="w-full bg-transparent text-sm text-text placeholder-text-tertiary focus:outline-none border-none"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-border bg-surface animate-fade-in">
          <div className="px-4 py-3 space-y-1">
            <Link
              to="/"
              onClick={() => setIsMenuOpen(false)}
              className="block text-sm text-text-secondary hover:text-text px-3 py-2.5 rounded-md hover:bg-elevated no-underline transition-colors"
            >
              Inicio
            </Link>
            <Link
              to="/news"
              onClick={() => setIsMenuOpen(false)}
              className="block text-sm text-text-secondary hover:text-text px-3 py-2.5 rounded-md hover:bg-elevated no-underline transition-colors"
            >
              Noticias
            </Link>
            <Link
              to="/map"
              onClick={() => setIsMenuOpen(false)}
              className="block text-sm text-text-secondary hover:text-text px-3 py-2.5 rounded-md hover:bg-elevated no-underline transition-colors"
            >
              Mapa
            </Link>
            <Link
              to="/multimedia"
              onClick={() => setIsMenuOpen(false)}
              className="block text-sm text-text-secondary hover:text-text px-3 py-2.5 rounded-md hover:bg-elevated no-underline transition-colors"
            >
              Multimedia
            </Link>
            <Link
              to="/about"
              onClick={() => setIsMenuOpen(false)}
              className="block text-sm text-text-secondary hover:text-text px-3 py-2.5 rounded-md hover:bg-elevated no-underline transition-colors"
            >
              Quiénes Somos
            </Link>
            {isAdmin && (
              <Link
                to="/upload"
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm font-medium text-white bg-accent hover:bg-accent-hover px-3 py-2.5 rounded-md no-underline transition-colors mt-2"
              >
                Publicar
              </Link>
            )}
            {/* Theme toggle mobile */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 w-full text-left text-sm text-text-secondary px-3 py-2.5 rounded-md hover:bg-elevated bg-transparent border-none cursor-pointer transition-colors"
            >
              {theme === "dark" ? (
                <Sun className="h-3.5 w-3.5" strokeWidth={2} />
              ) : (
                <Moon className="h-3.5 w-3.5" strokeWidth={2} />
              )}
              {theme === "dark" ? "Modo claro" : "Modo oscuro"}
            </button>
            <div className="border-t border-border my-2" />
            {userInfo ? (
              <button
                onClick={() => {
                  handleLogout();
                  setIsMenuOpen(false);
                }}
                className="block w-full text-left text-sm text-text-secondary px-3 py-2.5 rounded-md hover:bg-elevated bg-transparent border-none cursor-pointer transition-colors"
              >
                Cerrar Sesión
              </button>
            ) : (
              <Link
                to="/login"
                onClick={() => setIsMenuOpen(false)}
                className="block text-sm text-text-secondary px-3 py-2.5 rounded-md hover:bg-elevated no-underline transition-colors"
              >
                Admin
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
