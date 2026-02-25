import { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { NewsCard } from "./NewsCard";
import { API_URL } from "../../config";

function AddNewsCard() {
  return (
    <Link to="/upload" className="group block no-underline">
      <div
        className="relative overflow-hidden mb-3 rounded-lg border-2 border-dashed border-border group-hover:border-accent flex items-center justify-center transition-colors"
        style={{ aspectRatio: "16/9" }}
      >
        <Plus className="h-8 w-8 text-text-tertiary group-hover:text-accent transition-colors" strokeWidth={1.5} />
      </div>
      <div className="pb-5 border-b border-border">
        <span className="text-[10px] uppercase tracking-[0.15em] text-text-tertiary font-medium">
          Nueva entrada
        </span>
        <h3 className="font-serif text-[1.15rem] text-text-tertiary group-hover:text-accent leading-[1.35] transition-colors mt-2 mb-2.5">
          Añadir noticia
        </h3>
      </div>
    </Link>
  );
}

export function NewsGrid({ limit }) {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const isAdmin = JSON.parse(localStorage.getItem("userInfo") || "null")?.isAdmin;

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
      <section className="page-container py-16">
        <div className="border-b border-border pb-3 mb-10">
          <div className="skeleton h-2 w-20 mb-2" />
          <div className="skeleton h-7 w-48" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {[1, 2, 3].map((i) => (
            <div key={i} className="pb-5 border-b border-border">
              <div
                className="skeleton w-full mb-3"
                style={{ aspectRatio: "16/9" }}
              />
              <div className="space-y-2">
                <div className="skeleton h-2 w-16" />
                <div className="skeleton h-5 w-full" />
                <div className="skeleton h-3 w-20" />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="page-container py-16 animate-fade-in">

      {/* Cabecera — rubric editorial */}
      <div className="border-b border-border pb-3 mb-10">
        {query ? (
          <>
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-medium">
              Búsqueda
            </span>
            <h2 className="font-serif text-3xl text-text mt-1">
              &ldquo;{query}&rdquo;
            </h2>
          </>
        ) : (
          <>
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-medium">
              Edición actual
            </span>
            <div className="flex items-end justify-between mt-1">
              <h2 className="font-serif text-3xl text-text">
                Últimas Noticias
              </h2>
              <span className="text-xs text-text-tertiary mb-0.5">
                {filtered.length}{" "}
                {filtered.length === 1 ? "artículo" : "artículos"}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Sin resultados */}
      {filtered.length === 0 && (
        <div className="py-16 border-b border-border">
          <p className="text-text-tertiary text-sm">
            No se encontraron noticias{query ? ` para "${query}"` : ""}.
          </p>
        </div>
      )}

      {/* Grid — uniforme, sin tarjeta destacada */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10 stagger-children">
        {isAdmin && !limit && !query && <AddNewsCard />}
        {displayed.map((item) => (
          <NewsCard key={item._id || item.id} news={item} />
        ))}
      </div>

      {/* Ver todas — enlace de texto, sin caja redondeada */}
      {limit && filtered.length > limit && (
        <div className="mt-12 flex justify-center">
          <Link
            to="/news"
            className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.12em] font-medium text-text-secondary hover:text-text border border-border hover:border-text-tertiary px-5 py-2.5 no-underline transition-colors"
          >
            Ver todas las noticias
            <span className="transition-transform group-hover:translate-x-0.5 inline-block">→</span>
          </Link>
        </div>
      )}
    </section>
  );
}
