import { Link } from "react-router-dom";
import { Terminal, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="glow-line" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 bg-accent/10 border border-accent/30 rounded-md flex items-center justify-center">
              <Terminal className="h-3.5 w-3.5 text-accent" strokeWidth={2.5} />
            </div>
            <span className="text-sm font-semibold text-text">ByteHub</span>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            <Link
              to="/"
              className="text-sm text-text-tertiary hover:text-text no-underline transition-colors"
            >
              Inicio
            </Link>
            <Link
              to="/news"
              className="text-sm text-text-tertiary hover:text-text no-underline transition-colors"
            >
              Noticias
            </Link>
            <Link
              to="/about"
              className="text-sm text-text-tertiary hover:text-text no-underline transition-colors"
            >
              Quiénes Somos
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/in/byte-hub-299b173b1/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-accent transition-colors"
              title="LinkedIn"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/bytehub_26?igsh=MjZhZnQwbnIycGI1&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-tertiary hover:text-accent transition-colors"
              title="Instagram"
            >
              <Instagram className="h-5 w-5" />
            </a>
          </div>

          {/* Credit */}
          <p className="text-sm text-text-tertiary">
            Proyecto Multimedia 25-26 · © 2026
          </p>
        </div>
      </div>
    </footer>
  );
}
