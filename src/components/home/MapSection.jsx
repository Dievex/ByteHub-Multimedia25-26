import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export function MapSection() {
  return (
    <section className="py-20 bg-elevated border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section rubric */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-5 h-[2px] bg-accent shrink-0" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
            Nueva Funcionalidad
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Text */}
          <div>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mb-6">
              Descubre el origen de
              <br />
              <em className="text-accent">tus juegos favoritos</em>
            </h2>

            <p className="text-text-secondary leading-relaxed mb-8 max-w-md">
              Sumérgete en nuestro mapa interactivo global. Explora qué videojuegos
              han nacido en cada rincón del planeta, desde las grandes producciones
              de Japón y EE.UU. hasta las joyas ocultas del desarrollo indie europeo
              y latinoamericano.
            </p>

            {/* Text-link CTA — no filled button */}
            <Link
              to="/map"
              className="group inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text border-b border-text-tertiary hover:border-text pb-0.5 no-underline transition-colors"
            >
              Explorar el Mapa
              <ArrowRight
                className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </Link>
          </div>

          {/* Map — raw rectangle, no glow card wrapper */}
          <Link to="/map" className="group block">
            <div className="border border-border rounded-lg overflow-hidden aspect-video group-hover:border-accent/30 transition-colors">
              <div className="w-full h-full pointer-events-none">
                <ComposableMap
                  projectionConfig={{ scale: 160, center: [0, 15] }}
                  className="w-full h-full"
                >
                  <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                      geographies.map((geo) => (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          style={{
                            default: {
                              fill: "#2e2b27",
                              stroke: "#3d3833",
                              strokeWidth: 0.5,
                              outline: "none",
                            },
                            hover: {
                              fill: "#d97706",
                              stroke: "#b45309",
                              strokeWidth: 0.75,
                              outline: "none",
                            },
                          }}
                        />
                      ))
                    }
                  </Geographies>
                </ComposableMap>
              </div>
            </div>
            <p className="text-[10px] uppercase tracking-[0.1em] text-text-tertiary mt-2 text-right">
              Haz clic para explorar →
            </p>
          </Link>

        </div>
      </div>
    </section>
  );
}
