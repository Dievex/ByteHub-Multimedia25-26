import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { NewsCard } from "./NewsCard";
import { API_URL } from "../../config";

export function NewsGrid({ limit }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  useEffect(() => {
    fetch(`${API_URL}/api/news`)
      .then((res) => res.json())
      .then((data) => {
        setNews(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching news:", err);
        setNews([
          {
            id: 1,
            title: "El futuro del Ray Tracing en consolas",
            excerpt:
              "Analizamos las nuevas tecnologías que cambiarán la iluminación en los videojuegos.",
            category: "Tecnología",
            date: "12 Feb 2026",
            image:
              "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
          },
          {
            id: 2,
            title: "Campeonato Mundial de Valorant",
            excerpt:
              "Los mejores equipos se enfrentan en una final épica este fin de semana.",
            category: "eSports",
            date: "10 Feb 2026",
            image:
              "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
          },
          {
            id: 3,
            title: "Indie Gems: Tesoros ocultos de Febrero",
            excerpt:
              "Descubre los juegos independientes que están dando de que hablar.",
            category: "Indie",
            date: "08 Feb 2026",
            image:
              "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800",
          },
        ]);
        setLoading(false);
      });
  }, []);

  // Filter by search query
  const filtered = query
    ? news.filter(
        (n) =>
          n.title.toLowerCase().includes(query.toLowerCase()) ||
          n.excerpt?.toLowerCase().includes(query.toLowerCase()) ||
          n.category?.toLowerCase().includes(query.toLowerCase()),
      )
    : news;

  const displayed = limit ? filtered.slice(0, limit) : filtered;

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-surface border border-border rounded-lg overflow-hidden"
            >
              <div
                className="skeleton w-full"
                style={{ aspectRatio: "16/9" }}
              />
              <div className="p-4 space-y-3">
                <div className="skeleton h-3 w-16" />
                <div className="skeleton h-5 w-full" />
                <div className="skeleton h-4 w-3/4" />
                <div className="skeleton h-3 w-20" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      {/* Section header */}
      <div className="flex items-end justify-between mb-8">
        <div>
          {query ? (
            <>
              <p className="text-sm text-text-tertiary mb-1">Resultados para</p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight">
                &ldquo;{query}&rdquo;
              </h2>
            </>
          ) : (
            <h2 className="text-2xl sm:text-3xl font-semibold text-text tracking-tight">
              Últimas Noticias
            </h2>
          )}
        </div>
        <span className="text-xs text-text-tertiary">
          {filtered.length} {filtered.length === 1 ? "artículo" : "artículos"}
        </span>
      </div>

      {/* No results */}
      {filtered.length === 0 && (
        <div className="text-center py-20">
          <p className="text-text-tertiary text-sm">
            No se encontraron noticias{query ? ` para "${query}"` : ""}.
          </p>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
        {displayed.map((item) => (
          <NewsCard key={item._id || item.id} news={item} />
        ))}
      </div>

      {/* Ver todas button */}
      {limit && filtered.length > limit && (
        <div className="mt-10 text-center">
          <Link
            to="/news"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-surface border border-border text-text-secondary hover:text-text hover:border-text-tertiary transition-colors text-sm font-medium"
          >
            Ver todas las noticias
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
      )}
    </section>
  );
}
