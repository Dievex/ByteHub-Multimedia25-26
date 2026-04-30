import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const MAP_COLORS = {
  dark: {
    bg: "#171614",
    fill: "#2e2b27",
    stroke: "#3d3833",
    hover: "#b5432a",
    hoverStroke: "#9a3822",
  },
  light: {
    bg: "#f2efe9",
    fill: "#d4cfc6",
    stroke: "#c0b9b0",
    hover: "#8f2d1a",
    hoverStroke: "#72231a",
  },
};

export function MapSection() {
  const [isDark, setIsDark] = useState(
    !document.documentElement.classList.contains("light"),
  );

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setIsDark(!document.documentElement.classList.contains("light")),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <section className="py-20 bg-elevated border-y border-border">
      <div className="page-container">
        {/* Section rubric */}
        <div className="flex items-center gap-3 mb-12">
          <div className="w-5 h-0.5 bg-accent shrink-0" />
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
              Sumérgete en nuestro mapa interactivo global. Explora qué
              videojuegos han nacido en cada rincón del planeta, desde las
              grandes producciones de Japón y EE.UU. hasta las joyas ocultas del
              desarrollo indie europeo y latinoamericano.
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
              <div
                className="w-full h-full pointer-events-none"
                style={{
                  background: isDark ? MAP_COLORS.dark.bg : MAP_COLORS.light.bg,
                }}
              >
                <ComposableMap
                  projectionConfig={{ scale: 160, center: [0, 15] }}
                  className="w-full h-full"
                  style={{ background: "transparent" }}
                >
                  <Geographies geography={geoUrl}>
                    {({ geographies }) => {
                      const c = isDark ? MAP_COLORS.dark : MAP_COLORS.light;
                      return geographies.map((geo) => (
                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          style={{
                            default: {
                              fill: c.fill,
                              stroke: c.stroke,
                              strokeWidth: 0.5,
                              outline: "none",
                            },
                            hover: {
                              fill: c.hover,
                              stroke: c.hoverStroke,
                              strokeWidth: 0.75,
                              outline: "none",
                            },
                            pressed: {
                              fill: c.hoverStroke,
                              stroke: c.hoverStroke,
                              strokeWidth: 0.75,
                              outline: "none",
                            },
                          }}
                        />
                      ));
                    }}
                  </Geographies>
                </ComposableMap>
              </div>
            </div>
            <p className="text-[10px] uppercase tracking-widest text-text-tertiary mt-2 text-right">
              Haz clic para explorar →
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
