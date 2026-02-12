import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Tag, Trash2, Edit } from 'lucide-react'

export function NewsDetail() {
  const { id } = useParams()
  const [news, setNews] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null')
  const isAdmin = userInfo?.isAdmin

  useEffect(() => {
    fetch(`http://localhost:3000/api/news/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Noticia no encontrada')
        return res.json()
      })
      .then(data => {
        setNews(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleDelete = async () => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta noticia? Esta acción no se puede deshacer.')) {
      try {
        const response = await fetch(`http://localhost:3000/api/news/${id}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${userInfo.token}`,
          },
        })

        if (response.ok) {
          alert('Noticia eliminada correctamente')
          navigate('/news')
        } else {
          alert('Error al eliminar la noticia')
        }
      } catch (error) {
        alert('Error de conexión')
      }
    }
  }

  if (loading) return <div className="min-h-screen pt-32 text-center text-white">Cargando noticia...</div>
  if (error) return <div className="min-h-screen pt-32 text-center text-red-500">{error}</div>
  if (!news) return null

  return (
    <article className="min-h-screen pt-24 pb-20 bg-bytehub-dark">
      {/* Hero Image */}
      <div className="w-full h-[50vh] relative">
        <div className="absolute inset-0 bg-gradient-to-t from-bytehub-dark to-transparent z-10" />
        <img 
          src={news.image} 
          alt={news.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 z-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
          <div className="flex justify-between items-end mb-6">
            <Link to="/news" className="inline-flex items-center text-bytehub-green hover:text-white transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Volver a Noticias
            </Link>
            
            {isAdmin && (
                <div className="flex gap-3">
                    <Link 
                        to={`/news/edit/${id}`}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition-colors font-bold text-sm"
                    >
                        <Edit className="h-4 w-4" />
                        Editar
                    </Link>
                    <button 
                        onClick={handleDelete}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-md transition-colors font-bold text-sm"
                    >
                        <Trash2 className="h-4 w-4" />
                        Eliminar
                    </button>
                </div>
            )}
          </div>
          
          <div className="flex items-center gap-4 mb-4 text-sm font-medium">
            <span className="flex items-center text-bytehub-green bg-bytehub-green/10 px-3 py-1 rounded-full border border-bytehub-green/20">
              <Tag className="h-3 w-3 mr-2" />
              {news.category}
            </span>
            <span className="flex items-center text-gray-400">
              <Calendar className="h-3 w-3 mr-2" />
              {news.date}
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            {news.title}
          </h1>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <p className="text-xl text-gray-300 font-medium leading-relaxed mb-10 border-l-4 border-bytehub-green pl-6 italic">
          {news.excerpt}
        </p>
        
        <div className="prose prose-invert prose-lg max-w-none prose-headings:text-bytehub-green prose-a:text-bytehub-green hover:prose-a:text-white prose-img:rounded-xl">
          {news.content ? (
            news.content.split('\n').map((paragraph, index) => (
              paragraph.trim() && <p key={index} className="mb-6 text-gray-300 leading-8">{paragraph}</p>
            ))
          ) : (
            <p className="text-gray-300 leading-8">Sin contenido disponible.</p>
          )}
        </div>
      </div>
    </article>
  )
}
