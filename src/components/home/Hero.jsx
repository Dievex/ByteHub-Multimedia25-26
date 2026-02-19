import { Link } from "react-router-dom";
import { ArrowRight, Zap } from "lucide-react";

export function Hero() {
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");
  const isAdmin = userInfo?.isAdmin;

  return (
    <section className="relative overflow-hidden animate-slide-up">
      {/* Background image */}
      <div className="relative h-[70vh] min-h-125 max-h-175">
        <img
          src="https://images.unsplash.com/photo-1604846887565-640d2f52d564?auto=format&fit=crop&q=80&w=1600"
          alt="Gaming"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-bg/80" />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-transparent to-bg/60" />
        <div className="absolute inset-0 noise" />

        {/* Content */}
        <div className="absolute inset-0 flex items-end z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-16">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/30 bg-accent/5 px-3 py-1.5 rounded-full mb-6">
              <Zap className="h-3 w-3" strokeWidth={3} />
              Tu fuente de noticias gaming
            </div>

            {/* Headline — Instrument Serif for editorial feel */}
            <h1 className="font-serif text-5xl sm:text-7xl lg:text-8xl text-text leading-[0.95] max-w-4xl mb-4">
              Noticias y cultura
              <br />
              del mundo <span className="text-accent italic">gaming</span>
            </h1>

            <p className="mt-4 text-text-secondary text-base sm:text-lg max-w-xl leading-relaxed">
              Análisis sin filtro. Noticias sin clickbait.
              <span className="text-text-tertiary">
                {" "}
                Cultura gaming como debe ser.
              </span>
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {isAdmin && (
                <Link
                  to="/upload"
                  className="group inline-flex items-center gap-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover px-5 py-3 rounded-md no-underline transition-colors"
                >
                  Empezar a Crear
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={2}
                  />
                </Link>
              )}
              <Link
                to="/news"
                className="inline-flex items-center gap-2 text-sm text-text-secondary hover:text-text border border-border hover:border-text-tertiary px-5 py-3 rounded-md no-underline transition-colors"
              >
                Leer Noticias
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
