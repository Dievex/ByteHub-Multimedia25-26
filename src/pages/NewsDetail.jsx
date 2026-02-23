import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Trash2, Edit, Calendar } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { API_URL } from "../config";

export function NewsDetail() {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");
  const isAdmin = userInfo?.isAdmin;

  useEffect(() => {
    fetch(`${API_URL}/api/news/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Noticia no encontrada");
        return res.json();
      })
      .then((data) => {
        setNews(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleDelete = async () => {
    if (window.confirm("¿Estás seguro de que quieres eliminar esta noticia?")) {
      try {
        const response = await fetch(`${API_URL}/api/news/${id}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${userInfo.token}` },
        });
        if (response.ok) {
          navigate("/news");
        } else {
          alert("Error al eliminar la noticia");
        }
      } catch {
        alert("Error de conexión");
      }
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="space-y-4">
          <div className="skeleton h-3 w-24" />
          <div className="skeleton h-8 w-full" />
          <div className="skeleton h-8 w-2/3" />
          <div className="skeleton h-64 w-full mt-4 rounded-lg" />
        </div>
      </div>
    );
  }

  if (error)
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-red-400 text-sm">
        {error}
      </div>
    );
  if (!news) return null;

  return (
    <article className="animate-fade-in -mt-16">
      {/* Hero Image */}
      <div
        className="w-full h-[50vh] max-h-[450px] relative"
        style={{ maskImage: "linear-gradient(to bottom, black 45%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 100%)" }}
      >
        {(() => {
          const broken =
            news.image?.startsWith("http://localhost") ||
            news.image?.includes("/uploads/");
          const heroImage = broken
            ? "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200"
            : news.image;
          return (
        <img
          src={heroImage}
          alt={news.title}
          className="w-full h-full object-cover"
        />
          );
        })()}
        <div className="absolute inset-0 bg-bg/30" />
        <div className="absolute inset-0 noise" />
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-24 relative z-10">
        {/* Nav */}
        <div className="flex items-center justify-between mb-8">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text no-underline transition-colors"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={2} />
            Volver
          </Link>

          {isAdmin && (
            <div className="flex gap-2">
              <Link
                to={`/news/edit/${id}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-text bg-surface border border-border hover:bg-elevated px-3 py-1.5 rounded-md no-underline transition-colors"
              >
                <Edit className="h-3.5 w-3.5" strokeWidth={2} />
                Editar
              </Link>
              <button
                onClick={handleDelete}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-red-400 bg-danger-subtle border border-danger/20 hover:bg-danger/20 px-3 py-1.5 rounded-md cursor-pointer transition-colors"
              >
                <Trash2 className="h-3.5 w-3.5" strokeWidth={2} />
                Eliminar
              </button>
            </div>
          )}
        </div>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-[10px] uppercase tracking-[0.15em] text-accent font-medium">
            {news.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-text-tertiary">
            <Calendar className="h-3 w-3" strokeWidth={2} />
            {news.date}
          </span>
        </div>

        {/* Title */}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-text leading-tight mb-6">
          {news.title}
        </h1>

        {/* Excerpt */}
        <p className="text-text-secondary text-lg leading-relaxed mb-8 border-l-2 border-accent/40 pl-4">
          {news.excerpt}
        </p>

        <div className="h-px bg-border my-8" />

        {/* Body */}
        <div
          className="prose prose-sm sm:prose-base max-w-none
          prose-headings:font-semibold prose-headings:text-text prose-headings:tracking-tight
          prose-p:text-text-secondary prose-p:leading-relaxed
          prose-a:text-accent prose-a:no-underline hover:prose-a:underline
          prose-strong:text-text prose-strong:font-semibold
          prose-li:text-text-secondary
          prose-ol:text-text-secondary
          prose-ul:text-text-secondary
          prose-img:rounded-lg prose-img:border prose-img:border-border
          prose-blockquote:border-accent/40 prose-blockquote:text-text-secondary
          prose-code:text-accent prose-code:bg-surface prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
          prose-hr:border-border
          mb-16
        "
        >
          <ReactMarkdown>
            {news.content || "Sin contenido disponible."}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  );
}
