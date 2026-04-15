import { useState, useEffect, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  LogIn,
  LogOut,
  Search,
  Sun,
  Moon,
} from "lucide-react";

// ─── Variantes del panel desplegable ─────────────────────────────────────────
const panelVariants = {
  hidden: {
    opacity: 0,
    y: -6,
    scaleY: 0.96,
  },
  visible: {
    opacity: 1,
    y: 0,
    scaleY: 1,
    transition: {
      type: "spring",
      stiffness: 420,
      damping: 32,
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    y: -4,
    scaleY: 0.98,
    transition: {
      duration: 0.16,
      ease: "easeIn",
    },
  },
};

const rowItemVariants = {
  hidden: { opacity: 0, x: -6 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.22, ease: [0.25, 1, 0.5, 1] },
  },
};

// Línea de foco que se dibuja bajo el input
const focusLineVariants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.08 },
  },
};

// ─── Navbar ───────────────────────────────────────────────────────────────────
export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");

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

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
  };

  // ESC cierra la búsqueda
  useEffect(() => {
    if (!searchOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  // Scroll hide/show
  const [visible, setVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY < 20) {
        setVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        setVisible(false);
        setIsMenuOpen(false);
        setSearchOpen(false);
      } else if (currentY < lastScrollY.current - 6) {
        setVisible(true);
      }
      lastScrollY.current = currentY;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { to: "/news", label: "Noticias" },
    { to: "/map", label: "Mapa" },
    { to: "/multimedia", label: "Multimedia" },
    { to: "/quiz", label: "Descubre" },
    { to: "/about", label: "Quiénes Somos" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-in-out ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="px-4 sm:px-6 py-5">

        {/* ── Pill flotante ── */}
        <nav className="liquid-glass-pill max-w-5xl mx-auto relative flex items-center h-14 px-6">

          {/* Logo */}
          <Link to="/" className="no-underline shrink-0">
            <span className="font-display text-base text-text leading-none">
              ByteHub
            </span>
          </Link>

          {/* Nav central */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="text-[12px] uppercase tracking-[0.12em] font-semibold text-text-secondary hover:text-text no-underline transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Acciones */}
          <div className="flex items-center gap-3 ml-auto">
            <div className="hidden md:flex items-center gap-3">
              {userInfo ? (
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.12em] font-semibold text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer transition-colors"
                >
                  <LogOut className="h-3.5 w-3.5" strokeWidth={2} />
                  Salir
                </button>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 text-[12px] uppercase tracking-[0.12em] font-semibold text-text-tertiary hover:text-text no-underline transition-colors"
                >
                  <LogIn className="h-3.5 w-3.5" strokeWidth={2} />
                  Admin
                </Link>
              )}
            </div>

            <div className="hidden md:block w-px h-4 bg-white/10" />

            <button
              onClick={toggleTheme}
              className="text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer p-1 transition-colors"
              title={theme === "dark" ? "Modo claro" : "Modo oscuro"}
            >
              {theme === "dark" ? (
                <Sun className="h-[18px] w-[18px]" strokeWidth={2} />
              ) : (
                <Moon className="h-[18px] w-[18px]" strokeWidth={2} />
              )}
            </button>

            {/* Botón búsqueda — se torna accent cuando está activo */}
            <button
              onClick={() => {
                setSearchOpen((v) => !v);
                setIsMenuOpen(false);
              }}
              className={`bg-transparent border-none cursor-pointer p-1 transition-colors ${
                searchOpen ? "text-accent" : "text-text-tertiary hover:text-text"
              }`}
              title="Buscar"
            >
              <motion.div
                animate={{ rotate: searchOpen ? 90 : 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 28 }}
              >
                {searchOpen ? (
                  <X className="h-[18px] w-[18px]" strokeWidth={2} />
                ) : (
                  <Search className="h-[18px] w-[18px]" strokeWidth={2} />
                )}
              </motion.div>
            </button>

            {/* Hamburger móvil */}
            <button
              onClick={() => {
                setIsMenuOpen(!isMenuOpen);
                setSearchOpen(false);
              }}
              className="md:hidden text-text-secondary hover:text-text bg-transparent border-none p-1 cursor-pointer transition-colors"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" strokeWidth={2} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={2} />
              )}
            </button>
          </div>
        </nav>

        {/* ── Panel de búsqueda ── */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              className="max-w-5xl mx-auto mt-2"
              style={{ originY: 0 }}
              variants={panelVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="liquid-glass-panel px-5 py-3.5">
                <form onSubmit={handleSearch} className="relative flex items-center gap-3">

                  {/* Icono lupa */}
                  <motion.span variants={rowItemVariants} className="shrink-0">
                    <Search
                      className="h-3.5 w-3.5 text-text-tertiary"
                      strokeWidth={2}
                    />
                  </motion.span>

                  {/* Input */}
                  <motion.div variants={rowItemVariants} className="flex-1 relative">
                    <input
                      autoFocus
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Buscar noticias..."
                      className="w-full bg-transparent text-sm text-text placeholder-text-tertiary focus:outline-none border-none pb-1"
                      style={{ caretColor: "var(--color-accent)" }}
                    />
                    {/* Línea inferior que se dibuja al abrir */}
                    <motion.div
                      variants={focusLineVariants}
                      className="absolute bottom-0 left-0 right-0 h-px bg-accent/40"
                      style={{ originX: 0 }}
                    />
                  </motion.div>

                  {/* Botón cerrar */}
                  <motion.button
                    variants={rowItemVariants}
                    type="button"
                    onClick={closeSearch}
                    className="text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer shrink-0 transition-colors"
                  >
                    <X className="h-3.5 w-3.5" strokeWidth={2} />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Menú móvil ── */}
        {isMenuOpen && (
          <div className="md:hidden max-w-5xl mx-auto mt-2 animate-fade-in">
            <div className="liquid-glass-panel px-5 py-4">
              <div className="space-y-0.5">
                {navLinks.map(({ to, label }) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={() => setIsMenuOpen(false)}
                    className="block text-[11px] uppercase tracking-[0.12em] font-semibold text-text-secondary hover:text-text py-2.5 no-underline transition-colors border-b border-white/5 last:border-0"
                  >
                    {label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 mt-2 border-t border-white/5 flex flex-col gap-1">
                <button
                  onClick={toggleTheme}
                  className="text-left text-[11px] uppercase tracking-[0.12em] font-semibold text-text-tertiary hover:text-text py-2 bg-transparent border-none cursor-pointer transition-colors"
                >
                  {theme === "dark" ? "Modo claro" : "Modo oscuro"}
                </button>

                {userInfo ? (
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                    className="text-left text-[11px] uppercase tracking-[0.12em] font-semibold text-text-tertiary hover:text-text py-2 bg-transparent border-none cursor-pointer transition-colors"
                  >
                    Cerrar Sesión
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="text-[11px] uppercase tracking-[0.12em] font-semibold text-text-tertiary hover:text-text py-2 no-underline transition-colors"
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
