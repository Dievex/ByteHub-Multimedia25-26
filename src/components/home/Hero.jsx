import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useMotionValue,
  useScroll,
  useVelocity,
  useSpring,
  useTransform,
  useAnimationFrame,
} from "framer-motion";
import { API_URL } from "../../config";
import { GAME_IMAGES } from "./gameImages";

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Repite el array hasta tener al menos `min` elementos (para loops sin costura). */
function pad(images, min = 10) {
  if (images.length === 0) return [];
  const out = [];
  while (out.length < min) out.push(...images);
  return out;
}


// ─── ImageStrip ───────────────────────────────────────────────────────────────

function ImageStrip({ images, speed = 35, reverse = false }) {
  const trackRef = useRef(null);
  const [duration, setDuration] = useState(null);

  const padded = pad(images);
  const doubled = [...padded, ...padded]; // duplicado para loop sin costura

  // Medimos el ancho real del track para calcular la duración exacta.
  // CSS animation: va de 0 a -50% del propio ancho (= un ciclo completo).
  useEffect(() => {
    if (!trackRef.current) return;
    const halfW = trackRef.current.scrollWidth / 2;
    if (halfW > 0) setDuration(halfW / speed);
  }, [speed]);

  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        ref={trackRef}
        className="flex h-full will-change-transform"
        style={{
          width: "max-content",
          gap: "3px",
          animation: duration
            ? `${reverse ? "marquee-right" : "marquee-left"} ${duration}s linear infinite`
            : undefined,
        }}
      >
        {doubled.map((src, i) => (
          <div key={i} className="shrink-0 h-full aspect-video overflow-hidden">
            <img
              src={src}
              alt=""
              className="h-full w-full object-cover pointer-events-none select-none"
              loading="lazy"
              draggable={false}
              onError={(e) => {
                e.currentTarget.style.visibility = "hidden";
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── GameImageMarquee (fondo del hero) ────────────────────────────────────────

function GameImageMarquee() {
  if (GAME_IMAGES.length === 0) return null;

  // Cada fila recibe un tercio exclusivo — nunca se repite la misma imagen en dos filas a la vez
  const third = Math.ceil(GAME_IMAGES.length / 3);
  const row1 = GAME_IMAGES.slice(0, third);
  const row2 = GAME_IMAGES.slice(third, third * 2);
  const row3 = GAME_IMAGES.slice(third * 2);

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      {/* Tiras de imágenes */}
      <div className="absolute inset-0 flex flex-col gap-[3px] opacity-[0.22]">
        {/* Fila 1 — siempre visible */}
        <div className="flex-1 min-h-0 relative">
          <ImageStrip images={row1} speed={26} />
        </div>

        {/* Fila 2 — dirección contraria — siempre visible */}
        <div className="flex-1 min-h-0 relative">
          <ImageStrip images={row2} speed={19} reverse />
        </div>

        {/* Fila 3 */}
        <div className="flex-1 min-h-0 relative">
          <ImageStrip images={row3} speed={33} />
        </div>
      </div>

      {/* Fade vertical — bg sólido en bordes, transparente en el centro */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            to bottom,
            var(--color-bg) 0%,
            transparent 22%,
            transparent 68%,
            var(--color-bg) 100%
          )`,
        }}
      />

      {/* Vignette lateral suave */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(
            to right,
            var(--color-bg) 0%,
            transparent 8%,
            transparent 92%,
            var(--color-bg) 100%
          )`,
        }}
      />
    </div>
  );
}

// ─── ScrollTicker ─────────────────────────────────────────────────────────────

const FALLBACK_HEADLINES = [
  { id: null, title: "El futuro del Ray Tracing en consolas" },
  { id: null, title: "Campeonato Mundial de Valorant 2026" },
  { id: null, title: "Indie Gems: Tesoros ocultos de Febrero" },
  { id: null, title: "Nintendo Switch 2 — primeras impresiones" },
  { id: null, title: "IA generativa y el diseño de videojuegos" },
];

function ScrollTicker({ items }) {
  const trackRef = useRef(null);
  const posX = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });

  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [-30, 0, 30], {
    clamp: true,
  });

  const directionFactor = useRef(1);
  const BASE_SPEED = 80;

  useAnimationFrame((_t, delta) => {
    const vf = velocityFactor.get();

    if (vf < 0) directionFactor.current = -1;
    else if (vf > 0) directionFactor.current = 1;

    const baseMove = directionFactor.current * BASE_SPEED * (Math.min(delta, 100) / 1000);
    const boostedMove = baseMove + baseMove * Math.abs(vf);

    const track = trackRef.current;
    if (!track) {
      posX.set(posX.get() + boostedMove);
      return;
    }

    const halfW = track.scrollWidth / 2;
    let next = posX.get() + boostedMove;
    if (next <= -halfW) next += halfW;
    if (next > 0) next -= halfW;

    posX.set(next);
  });

  const tickerItems = [...items, ...items];

  return (
    <div className="border-t border-border overflow-hidden shrink-0">
      <motion.div
        ref={trackRef}
        className="ticker-track py-4"
        style={{ x: posX, skewX }}
      >
        {tickerItems.map((item, i) => (
          <Link
            key={i}
            to={item.id ? `/news/${item.id}` : "/news"}
            className="inline-flex items-center gap-6 px-6 text-[13px] uppercase tracking-[0.12em] text-text-tertiary hover:text-accent whitespace-nowrap no-underline transition-colors"
          >
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
            />
            {item.title}
          </Link>
        ))}
      </motion.div>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

export function Hero() {
  const [headlines, setHeadlines] = useState(FALLBACK_HEADLINES);

  useEffect(() => {
    fetch(`${API_URL}/api/news`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setHeadlines(
            data.map((n) => ({ id: n._id || n.id, title: n.title })),
          );
        }
      })
      .catch(() => {});
  }, []);

  return (
    <section className="relative -mt-16 min-h-[100svh] flex flex-col overflow-hidden">
      {/* Fondo: marquee de imágenes */}
      <GameImageMarquee />

      {/* Grano analógico sobre las imágenes */}
      <div className="noise absolute inset-0 pointer-events-none z-0" />

      {/* Titular centrado */}
      <div className="relative z-10 flex-1 flex items-center justify-center page-container">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="hero-line-wrap">
            <p
              className="font-display text-[clamp(3rem,8vw,5.5rem)] leading-none text-text hero-line"
              style={{ animationDelay: "100ms" }}
            >
              ByteHub
            </p>
          </div>
          <h1 className="font-serif text-[clamp(2rem,4.5vw,3.5rem)] text-text leading-[1.15]">
            <span className="hero-line-wrap">
              <span className="hero-line">Noticias y cultura</span>
            </span>
            <span className="hero-line-wrap">
              <span className="hero-line hero-line-2">
                del mundo <em className="text-accent">gaming</em>
              </span>
            </span>
          </h1>
        </div>
      </div>

      {/* Ticker de titulares */}
      <ScrollTicker items={headlines} />
    </section>
  );
}
