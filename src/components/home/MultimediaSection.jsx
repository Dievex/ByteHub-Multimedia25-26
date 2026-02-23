import { Link } from "react-router-dom";
import { Play, ArrowRight, Mic } from "lucide-react";

export function MultimediaSection() {
  return (
    <section className="py-20 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section rubric */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-5 h-[2px] bg-accent shrink-0" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
            Contenido Exclusivo
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Visual — raw rectangle, no glow wrapper, order-2 on desktop */}
          <Link to="/multimedia" className="group block lg:order-2">
            <div className="border border-border rounded-lg overflow-hidden aspect-video group-hover:border-accent/30 transition-colors flex items-center justify-center bg-surface">
              <div className="flex items-center gap-12">
                <div className="flex flex-col items-center gap-3 transition-transform duration-300 group-hover:-translate-y-1">
                  <Play
                    className="w-10 h-10 text-accent"
                    strokeWidth={1}
                    fill="currentColor"
                  />
                  <span className="text-[10px] uppercase tracking-[0.15em] text-text-tertiary font-medium">
                    Videos
                  </span>
                </div>

                {/* Vertical divider */}
                <div className="w-px h-14 bg-border" />

                <div className="flex flex-col items-center gap-3 transition-transform duration-300 group-hover:translate-y-1">
                  <Mic className="w-10 h-10 text-accent" strokeWidth={1} />
                  <span className="text-[10px] uppercase tracking-[0.15em] text-text-tertiary font-medium">
                    Podcasts
                  </span>
                </div>
              </div>
            </div>
            <p className="text-[10px] uppercase tracking-[0.1em] text-text-tertiary mt-2 text-right">
              Haz clic para ver todo →
            </p>
          </Link>

          {/* Text — order-1 on desktop */}
          <div className="lg:order-1">
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mb-6">
              Escucha y mira
              <br />
              <em className="text-accent">nuestras historias</em>
            </h2>

            <p className="text-text-secondary leading-relaxed mb-8 max-w-md">
              Disfruta de nuestra selección de contenido multimedia. Desde podcasts
              con entrevistas exclusivas a desarrolladores hasta videos documentales
              sobre la historia de tus sagas favoritas. Todo en un solo lugar.
            </p>

            {/* Text-link CTA */}
            <Link
              to="/multimedia"
              className="group inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text border-b border-text-tertiary hover:border-text pb-0.5 no-underline transition-colors"
            >
              Ver Multimedia
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>

        </div>
      </div>
    </section>
  );
}
