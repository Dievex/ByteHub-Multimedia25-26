import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden animate-slide-up -mt-16">
      <div className="relative h-[72vh] min-h-[520px] max-h-[740px]">
        <img
          src="https://images.unsplash.com/photo-1604846887565-640d2f52d564?auto=format&fit=crop&q=80&w=1600"
          alt="Gaming"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Warm dark overlay — preserves image texture without drowning it */}
        <div className="absolute inset-0 bg-bg/78" />
        <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/10 to-bg/50" />
        <div className="absolute inset-0 noise" />

        {/* Content anchored to bottom */}
        <div className="absolute inset-0 flex items-end z-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-14">

            {/* Editorial rubric — amber line + small-caps label */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-[2px] bg-accent shrink-0" />
              <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
                Noticias Gaming
              </span>
            </div>

            {/* Headline — let the type own the page */}
            <h1 className="font-serif text-[clamp(3rem,10vw,8rem)] text-text leading-[0.88] max-w-5xl">
              Noticias y cultura
              <br />
              del mundo <em>gaming</em>
            </h1>

            {/* Subtext with vertical rule — editorial column feel */}
            <div className="flex items-start gap-5 mt-7">
              <div className="w-px h-12 bg-border shrink-0 mt-1" />
              <div>
                <p className="text-text-secondary text-sm max-w-xs leading-relaxed mb-5">
                  Análisis sin filtro. Noticias sin clickbait.{" "}
                  Cultura gaming como debe ser.
                </p>
                <Link
                  to="/news"
                  className="group inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text border-b border-text-tertiary hover:border-text pb-0.5 no-underline transition-colors"
                >
                  Leer Noticias
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
