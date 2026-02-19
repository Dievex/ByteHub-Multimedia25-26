import { Link } from "react-router-dom";
import { Globe, Map, ArrowRight } from "lucide-react";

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
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-accent to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-surface border border-border rounded-2xl p-2 shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
               {/* Abstract Map Representation or Icon since we don't have a screenshot yet */}
               <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-overlay hover:scale-105 transition-transform duration-700"></div>
               
               <div className="z-10 text-center space-y-4 p-8 bg-bg/60 backdrop-blur-sm rounded-xl border border-white/5">
                  <Map className="w-16 h-16 text-accent mx-auto mb-4 animate-pulse" />
                  <p className="text-sm font-medium text-text-secondary uppercase tracking-wider">Interactivo • Global • Descubrimiento</p>
               </div>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
