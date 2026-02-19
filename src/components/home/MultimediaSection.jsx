import { Link } from "react-router-dom";
import { Play, ArrowRight, Mic } from "lucide-react";

export function MultimediaSection() {
  return (
    <section className="py-20 bg-elevated border-y border-border relative overflow-hidden">
      <div className="absolute inset-0 noise opacity-50" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
           {/* Visual Content - Order 1 on mobile, Order 2 on desktop to alternate layout */}
           <Link to="/multimedia" className="relative group block cursor-pointer lg:order-2">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-accent rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="relative bg-surface border border-border rounded-2xl p-2 shadow-2xl overflow-hidden aspect-video flex items-center justify-center">
               <div className="w-full h-full flex flex-col items-center justify-center bg-bg/50 relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-700">
                    {/* Abstract background elements */}
                    <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-700"></div>
                    
                    {/* Icons */}
                    <div className="relative z-10 flex gap-8">
                        <div className="flex flex-col items-center gap-2 transform group-hover:-translate-y-2 transition-transform duration-500">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent/60 flex items-center justify-center shadow-lg shadow-accent/20">
                                <Play className="w-8 h-8 text-white fill-current" />
                            </div>
                            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Videos</span>
                        </div>
                        <div className="flex flex-col items-center gap-2 transform group-hover:translate-y-2 transition-transform duration-500 delay-100">
                            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-purple-600/60 flex items-center justify-center shadow-lg shadow-purple-500/20">
                                <Mic className="w-8 h-8 text-white" />
                            </div>
                            <span className="text-xs font-medium text-text-secondary uppercase tracking-wider">Podcasts</span>
                        </div>
                    </div>
               </div>
            </div>
          </Link>

          {/* Text Content - Order 2 on mobile, Order 1 on desktop */}
          <div className="space-y-6 lg:order-1">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-purple-400 border border-purple-500/30 bg-purple-500/5 px-3 py-1.5 rounded-full">
              <Play className="h-3 w-3" />
              Contenido Exclusivo
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-text font-serif leading-tight">
              Escucha y mira <br />
              <span className="text-purple-400">nuestras historias</span>
            </h2>
            
            <p className="text-lg text-text-secondary leading-relaxed">
              Disfruta de nuestra selección de contenido multimedia. Desde podcasts con entrevistas exclusivas a desarrolladores hasta videos documentales sobre la historia de tus sagas favoritas. Todo en un solo lugar.
            </p>
            
            <div className="pt-4">
              <Link
                to="/multimedia"
                className="group inline-flex items-center gap-2 text-white bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-medium transition-all hover:shadow-[0_0_20px_rgba(147,51,234,0.3)]"
              >
                Ver Multimedia
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
