import { Link } from "react-router-dom";
import { Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Top zone — three-column grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 border-b border-border">

          {/* Brand */}
          <div>
            <span className="font-serif text-xl text-text tracking-tight">
              ByteHub
            </span>
            <p className="text-[10px] uppercase tracking-[0.2em] text-text-tertiary mt-2">
              Noticias &amp; Cultura Gaming
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-2.5">
            {[
              { to: "/", label: "Inicio" },
              { to: "/news", label: "Noticias" },
              { to: "/map", label: "Mapa" },
              { to: "/multimedia", label: "Multimedia" },
              { to: "/about", label: "Quiénes Somos" },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className="block text-sm text-text-tertiary hover:text-text no-underline transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Social */}
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-text-tertiary mb-4">
              Síguenos
            </p>
            <div className="space-y-3">
              <a
                href="https://www.linkedin.com/in/byte-hub-299b173b1/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-text-tertiary hover:text-text transition-colors no-underline"
              >
                <Linkedin className="h-4 w-4" strokeWidth={1.5} />
                LinkedIn
              </a>
              <br />
              <a
                href="https://www.instagram.com/bytehub_26?igsh=MjZhZnQwbnIycGI1&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-sm text-text-tertiary hover:text-text transition-colors no-underline"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
                Instagram
              </a>
            </div>
          </div>

        </div>

        {/* Bottom zone — minimal meta */}
        <div className="py-4 flex flex-col sm:flex-row justify-between gap-1.5">
          <p className="text-xs text-text-tertiary">© 2026 ByteHub</p>
          <p className="text-xs text-text-tertiary">Proyecto Multimedia 25-26</p>
        </div>

      </div>
    </footer>
  );
}
