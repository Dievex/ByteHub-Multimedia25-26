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
      className="group block bg-surface border border-border rounded-lg overflow-hidden no-underline transition-all duration-200 hover:border-accent/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/5"
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
        <img
          src={imageSrc}
          alt={news.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <div className="absolute inset-0 bg-linear-to-t from-surface/60 via-transparent to-transparent" />

        {/* Category */}
        <div className="absolute top-3 left-3 text-xs font-medium text-text bg-bg/80 backdrop-blur-sm px-2.5 py-1 rounded-md border border-border/50">
          {news.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-text-tertiary mb-2">{news.date}</p>

        <h3 className="text-base font-semibold text-text group-hover:text-accent leading-snug transition-colors mb-2">
          {news.title}
        </h3>

        <p className="text-sm text-text-secondary leading-relaxed line-clamp-2 mb-3">
          {news.excerpt}
        </p>

        <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
          Leer más
          <ArrowUpRight
            className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={2}
          />
        </span>
      </div>
    </Link>
  );
}
