import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export function NewsCard({ news }) {
  const broken =
    news.image?.startsWith("http://localhost") ||
    news.image?.includes("/uploads/");
  const imageSrc = broken
    ? "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
    : news.image;

  return (
    <Link
      to={`/news/${news._id || news.id}`}
      className="group block no-underline"
    >
      {/* Imagen — sin borde-radius, sin card wrapper */}
      <div
        className="relative overflow-hidden mb-3"
        style={{ aspectRatio: "16/9" }}
      >
        <img
          src={imageSrc}
          alt={news.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-bg/30 to-transparent" />
      </div>

      {/* Contenido — naked, separado por border-b */}
      <div className="pb-5 border-b border-border">
        {/* Categoría — etiqueta small-caps, sin badge pill */}
        <span className="text-[10px] uppercase tracking-[0.15em] text-accent font-medium">
          {news.category}
        </span>

        {/* Título en serif */}
        <h3 className="font-serif text-[1rem] text-text group-hover:text-accent leading-snug transition-colors mt-1.5 mb-2">
          {news.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center justify-between">
          <p className="text-xs text-text-tertiary">{news.date}</p>
          <ArrowUpRight
            className="h-3.5 w-3.5 text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity"
            strokeWidth={1.5}
          />
        </div>
      </div>
    </Link>
  );
}
