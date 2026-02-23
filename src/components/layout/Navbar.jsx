import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  LogIn,
  LogOut,
  PenLine,
  Search,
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

  // Scroll hide/show — oculta al bajar, aparece al subir
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 20) {
        // Siempre visible al tope
        setVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        // Bajando más de 6px → ocultar
        setVisible(false);
        setIsMenuOpen(false);
        setSearchOpen(false);
      } else if (currentY < lastScrollY.current - 6) {
        // Subiendo más de 6px → mostrar
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/", label: "Inicio" },
    { to: "/news", label: "Noticias" },
    { to: "/map", label: "Mapa" },
    { to: "/multimedia", label: "Multimedia" },
    { to: "/about", label: "Quiénes Somos" },
  ];

  return (
    /* fixed + translate para slide up/down al hacer scroll */
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      {/* Espacio de respiro entre el pill y los bordes de la pantalla */}
      <div className="px-4 sm:px-6 py-3">
        {/* El pill flotante con Liquid Glass */}
        <nav className="liquid-glass-pill max-w-5xl mx-auto flex items-center justify-between h-12 px-5">

          {/* Logo — nombre en serif, sin caja de icono */}
          <Link to="/" className="no-underline shrink-0">
            <span className="font-serif text-xl text-text tracking-tight leading-none">
              ByteHub
            </span>
          </Link>

          {/* Nav central — small-caps, sin pill hover */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="text-[10.5px] uppercase tracking-[0.12em] font-medium text-text-secondary hover:text-text no-underline transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Acciones — iconos limpios */}
          <div className="flex items-center gap-3">
            {/* Desktop: tema + búsqueda + admin */}
            <div className="hidden md:flex items-center gap-3">
              {isAdmin && (
                <Link
                  to="/upload"
                  className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.1em] font-medium text-white bg-accent hover:bg-accent-hover px-3 py-1.5 rounded-full no-underline transition-colors"
                >
                  <PenLine className="h-3 w-3" strokeWidth={2} />
                  Publicar
                </Link>
              )}

              {userInfo ? (
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] font-medium text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Salir
                </button>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.1em] font-medium text-text-tertiary hover:text-text no-underline transition-colors"
                >
                  <LogIn className="h-3.5 w-3.5" strokeWidth={1.5} />
                  Admin
                </Link>
              )}
            </div>

            {/* Divider visual — solo desktop */}
            <div className="hidden md:block w-px h-4 bg-white/10" />

            <button
              onClick={toggleTheme}
              className="text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer p-1 transition-colors"
              title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.5} />
              )}
            </button>

            <button
              onClick={() => { setSearchOpen(!searchOpen); setIsMenuOpen(false); }}
              className="text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer p-1 transition-colors"
              title="Buscar"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </button>

            {/* Hamburger — solo mobile */}
            <button
              onClick={() => { setIsMenuOpen(!isMenuOpen); setSearchOpen(false); }}
              className="md:hidden text-text-secondary hover:text-text bg-transparent border-none p-1 cursor-pointer transition-colors"
            >
              {isMenuOpen ? (
                <X className="h-4.5 w-4.5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4.5 w-4.5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </nav>

        {/* Buscador — panel glass independiente debajo del pill */}
        {searchOpen && (
          <div className="max-w-5xl mx-auto mt-2 animate-fade-in">
            <div className="liquid-glass-panel px-5 py-3">
              <form onSubmit={handleSearch} className="flex items-center gap-3">
                <Search className="h-3.5 w-3.5 text-text-tertiary shrink-0" strokeWidth={1.5} />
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
                  onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                  className="text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>
              </form>
            </div>
          </div>
        )}

        {/* Menú mobile — panel glass independiente debajo del pill */}
        {isMenuOpen && (
          <div className="md:hidden max-w-5xl mx-auto mt-2 animate-fade-in">
            <div className="liquid-glass-panel px-5 py-4">
              <div className="space-y-0.5">
                {navLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-[11px] uppercase tracking-[0.12em] font-medium text-text-secondary hover:text-text py-2.5 no-underline transition-colors border-b border-white/5 last:border-0"
                  >
                    {label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 mt-2 border-t border-white/5 flex flex-col gap-1">
                <button
                  onClick={toggleTheme}
                  className="text-left text-[11px] uppercase tracking-[0.12em] font-medium text-text-tertiary hover:text-text py-2 bg-transparent border-none cursor-pointer transition-colors"
                >
                  {theme === "dark" ? "Modo claro" : "Modo oscuro"}
                </button>

                {isAdmin && (
                  <Link
                    to="/upload"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-[11px] uppercase tracking-[0.12em] font-medium text-accent py-2 no-underline"
                  >
                    Publicar
                  </Link>
                )}

                {userInfo ? (
                  <button
                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                    className="text-left text-[11px] uppercase tracking-[0.12em] font-medium text-text-tertiary hover:text-text py-2 bg-transparent border-none cursor-pointer transition-colors"
                  >
                    Cerrar Sesión
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-[11px] uppercase tracking-[0.12em] font-medium text-text-tertiary hover:text-text py-2 no-underline transition-colors"
                  >
                    Admin
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
