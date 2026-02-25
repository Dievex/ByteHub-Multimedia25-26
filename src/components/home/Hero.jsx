import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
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

  // Factor de velocidad: clamp:false permite negativos (scroll up → invertir)
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  });

  // Skew: las letras se inclinan en la dirección del movimiento
  // scroll down → inclina derecha (+), scroll up → inclina izquierda (-)
  const skewX = useTransform(smoothVelocity, [-2500, 0, 2500], [-30, 0, 30], {
    clamp: true,
  });

  const directionFactor = useRef(1); // +1 = derecha (normal)
  const BASE_SPEED = 80; // px/s en reposo

  useAnimationFrame((_t, delta) => {
    const vf = velocityFactor.get();

    if (vf < 0)
      directionFactor.current = -1; // scroll arriba → izquierda
    else if (vf > 0) directionFactor.current = 1; // scroll abajo → derecha

    const baseMove = directionFactor.current * BASE_SPEED * (delta / 1000);
    const boostedMove = baseMove + baseMove * Math.abs(vf);

    const track = trackRef.current;
    if (!track) {
      posX.set(posX.get() + boostedMove);
      return;
    }

    // Loop sin costura: contenido duplicado, reset en ±halfWidth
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
    /* min-h-screen = fallback (vh), min-h-svh = móvil moderno (svh, no reflota con la barra de dirección) */
    <section className="relative -mt-16 min-h-screen flex flex-col">
      <div className="noise absolute inset-0 pointer-events-none z-0" />

      {/* Franja ámbar — se dibuja de izquierda a derecha */}
      <div className="hero-draw-line h-0.75 bg-accent w-full relative z-10 shrink-0" />

      {/* Contenido central — crece para llenar el espacio entre franja y ticker */}
      <div className="relative z-10 flex-1 flex flex-col w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Masthead — pt responsive: en móvil justo para el navbar, en desktop con más aire */}
        <div className="hero-masthead flex items-center pt-24 sm:pt-28 pb-4 border-b border-border gap-3 shrink-0">
          <div className="w-5 h-0.5 bg-accent shrink-0" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
            Noticias Gaming
          </span>
        </div>

        {/* Titular — crece y centra verticalmente en el espacio restante */}
        <div className="relative flex-1 flex items-center py-6 sm:py-10">
          {/* Número fantasma decorativo */}
          <span
            aria-hidden="true"
            className="absolute right-0 bottom-0 font-serif leading-none select-none pointer-events-none hidden lg:block"
            style={{
              fontSize: "clamp(10rem, 22vw, 20rem)",
              color: "var(--color-text)",
              opacity: 0.055,
            }}
          >
            I
          </span>

          <h1 className="font-serif text-[clamp(3.2rem,9vw,8rem)] text-text leading-[0.88] max-w-5xl">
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

        {/* CTA strip — pegado al fondo del área de contenido */}
        <div className="hero-cta border-t border-border pt-5 pb-6 sm:pt-7 sm:pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 shrink-0">
          <p className="text-text-secondary text-sm max-w-xs leading-relaxed">
            Análisis sin filtro. Noticias sin clickbait. Cultura gaming como
            debe ser.
          </p>
          <Link
            to="/news"
            className="group inline-flex self-start sm:self-auto items-center gap-1.5 text-sm text-text-secondary hover:text-text border-b border-text-tertiary hover:border-text pb-0.5 no-underline transition-colors shrink-0"
          >
            Leer Noticias
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              strokeWidth={1.5}
            />
          </Link>
        </div>
      </div>

      {/* Ticker — siempre al borde inferior del viewport */}
      <ScrollTicker items={headlines} />
    </section>
  );
}
