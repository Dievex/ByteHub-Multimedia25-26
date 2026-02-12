import { Link } from 'react-router-dom'

export function NewsCard({ news }) {
  return (
    <article className="bg-bytehub-gray rounded-xl overflow-hidden hover:transform hover:scale-105 transition-all duration-300 border border-gray-800 hover:border-bytehub-green/50 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={news.image} 
          alt={news.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 bg-black/80 backdrop-blur text-bytehub-green text-xs font-bold px-2 py-1 rounded border border-bytehub-green/30">
          {news.category}
        </div>
      </div>
      <div className="p-6">
        <span className="text-gray-500 text-xs">{news.date}</span>
        <h3 className="text-xl font-bold mt-2 mb-3 text-white group-hover:text-bytehub-green transition-colors">
          {news.title}
        </h3>
        <p className="text-gray-400 text-sm line-clamp-3">
          {news.excerpt}
        </p>
        <Link 
          to={`/news/${news._id || news.id}`} 
          className="inline-block mt-4 text-bytehub-green text-sm font-semibold hover:underline"
        >
          Leer más →
        </Link>
      </div>
    </article>
  )
}
