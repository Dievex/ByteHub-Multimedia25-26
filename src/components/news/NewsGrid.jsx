import { useState, useEffect } from 'react'
import { NewsCard } from './NewsCard'

export function NewsGrid() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:3000/api/news')
      .then(res => res.json())
      .then(data => {
        setNews(data)
        setLoading(false)
      })
      .catch(err => {
        console.error("Error fetching news:", err)
        // Fallback mock data if API fails or is empty initially
        setNews([
            {
              id: 1,
              title: "El futuro del Ray Tracing en consolas",
              excerpt: "Analizamos las nuevas tecnologías que cambiarán la iluminación en los videojuegos.",
              category: "Tecnología",
              date: "12 Feb 2026",
              image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
            },
            {
              id: 2,
              title: "Campeonato Mundial de Valorant",
              excerpt: "Los mejores equipos se enfrentan en una final épica este fin de semana.",
              category: "eSports",
              date: "10 Feb 2026",
              image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800"
            },
            {
              id: 3,
              title: "Indie Gems: Tesoros ocultos de Febrero",
              excerpt: "Descubre los juegos independientes que están dando de que hablar.",
              category: "Indie",
              date: "08 Feb 2026",
              image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800"
            }
        ])
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="text-center text-white py-20">Cargando noticias...</div>

  return (
    <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-10 border-l-4 border-bytehub-green pl-4">Últimas Noticias</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {news.map((item) => (
          <NewsCard key={item._id || item.id} news={item} />
        ))}
      </div>
    </section>
  )
}
