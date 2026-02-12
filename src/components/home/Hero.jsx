import { Link } from 'react-router-dom'

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
          Tu portal al <span className="text-bytehub-green">Multiverso Gaming</span>
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-400">
          Las últimas noticias, reseñas y la mejor comunidad de jugadores. Comparte tus mejores jugadas con el mundo.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link to="/upload" className="px-8 py-3 border border-transparent text-base font-bold rounded-md text-black bg-bytehub-green hover:bg-bytehub-accent md:py-4 md:text-lg transition-all shadow-[0_0_15px_rgba(57,255,20,0.5)] hover:shadow-[0_0_25px_rgba(57,255,20,0.7)]">
            Empezar a Crear
          </Link>
          <Link to="/news" className="px-8 py-3 border border-gray-700 text-base font-bold rounded-md text-white hover:bg-gray-800 md:py-4 md:text-lg transition-all">
            Leer Noticias
          </Link>
        </div>
      </div>
    </section>
  )
}
