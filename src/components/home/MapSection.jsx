import { Link } from "react-router-dom";
import { Globe, ArrowRight } from "lucide-react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

export function MapSection() {
  return (
    <section className="py-20 bg-elevated border-y border-border relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Text Content */}
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-accent border border-accent/30 bg-accent/5 px-3 py-1.5 rounded-full">
              <Globe className="h-3 w-3" />
              Nueva Funcionalidad
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-text font-serif leading-tight">
              Descubre el origen de <br />
              <span className="text-accent">tus juegos favoritos</span>
            </h2>
            
            <p className="text-lg text-text-secondary leading-relaxed">
              Sumérgete en nuestro mapa interactivo global. Explora qué videojuegos han nacido en cada rincón del planeta, desde las grandes producciones de Japón y EE.UU. hasta las joyas ocultas del desarrollo indie europeo y latinoamericano.
            </p>
            
            <div className="pt-4">
              <Link
                to="/map"
                className="group inline-flex items-center gap-2 text-white bg-accent hover:bg-accent-hover px-6 py-3 rounded-lg font-medium transition-all hover:shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              >
                Explorar el Mapa
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Visual Content */}
          <Link to="/map" className="relative group block cursor-pointer">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-surface border border-border rounded-2xl p-2 shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
               <div className="w-full h-full pointer-events-none">
                 <ComposableMap projectionConfig={{ scale: 160, center: [0, 15] }} className="w-full h-full">
                    <Geographies geography={geoUrl}>
                      {({ geographies }) =>
                        geographies.map((geo) => (
                          <Geography
                            key={geo.rsmKey}
                            geography={geo}
                            style={{
                              default: {
                                fill: "#2A2A2A",
                                stroke: "#404040",
                                strokeWidth: 0.5,
                                outline: "none",
                              },
                              hover: {
                                fill: "#3B82F6",
                                stroke: "#60A5FA",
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
          </Link>
          
        </div>
      </div>
    </section>
  );
}
