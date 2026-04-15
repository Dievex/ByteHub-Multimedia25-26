import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, RotateCcw, Star } from "lucide-react";
import { API_URL } from "../config";

// ─── Configuración del cuestionario ──────────────────────────────────────────

const QUESTIONS = [
  {
    id: "friday",
    issue: "01",
    question: "Es viernes por la noche. ¿Qué pones?",
    options: [
      {
        label: "Algo en lo que perderme solo durante horas",
        value: "immersive",
        genres: ["rpg", "adventure"],
        tags: ["singleplayer"],
      },
      {
        label: "Llamo a amigos y montamos partida",
        value: "social",
        tags: ["multiplayer", "co-op"],
      },
      {
        label: "Algo ligero, sin presión",
        value: "casual",
        genres: ["casual", "simulation"],
        tags: ["casual", "relaxing"],
      },
      {
        label: "Lo que me esté retando ahora mismo",
        value: "challenge",
        genres: ["action"],
        tags: ["difficult"],
      },
    ],
  },
  {
    id: "death",
    issue: "02",
    question: "Mueres por décima vez en el mismo sitio. ¿Qué haces?",
    options: [
      {
        label: "Lo intento otra vez. Es parte del juego",
        value: "persistent",
        tags: ["difficult"],
      },
      {
        label: "Me frustro, pero sigo",
        value: "stubborn",
        tags: ["atmospheric"],
      },
      {
        label: "Busco un tutorial en YouTube",
        value: "guided",
        tags: ["story-rich"],
      },
      {
        label: "Eso no me suele pasar en los juegos que elijo",
        value: "selective",
        genres: ["casual", "simulation"],
        tags: ["casual"],
      },
    ],
  },
  {
    id: "time",
    issue: "03",
    question: "¿Cuánto tiempo tienes?",
    options: [
      {
        label: "20 minutos si tengo suerte",
        value: "short",
        tags: ["casual"],
        ordering: "-rating",
      },
      {
        label: "Una tarde entera, sin interrupciones",
        value: "afternoon",
        ordering: "-metacritic",
      },
      {
        label: "El juego decide. Sin límite",
        value: "unlimited",
        tags: ["story-rich"],
        ordering: "-metacritic",
      },
    ],
  },
  {
    id: "legacy",
    issue: "04",
    question: "¿Qué haría que recordaras este juego dentro de diez años?",
    options: [
      {
        label: "Sus personajes y su historia",
        value: "narrative",
        genres: ["rpg", "adventure"],
        tags: ["story-rich"],
      },
      {
        label: "Haber superado algo que parecía imposible",
        value: "achievement",
        genres: ["action"],
        tags: ["difficult"],
      },
      {
        label: "El tiempo que pasé con amigos jugando",
        value: "social",
        tags: ["multiplayer", "co-op"],
      },
      {
        label: "Un mundo que explorar una y otra vez",
        value: "world",
        genres: ["adventure", "rpg"],
        tags: ["open-world"],
      },
    ],
  },
  {
    id: "platform",
    issue: "05",
    question: "¿Dónde juegas habitualmente?",
    options: [
      { label: "PC", value: "pc", platforms: "4" },
      { label: "PlayStation", value: "playstation", platforms: "187,18" },
      { label: "Xbox", value: "xbox", platforms: "186,1" },
      { label: "Nintendo Switch", value: "switch", platforms: "7" },
    ],
  },
  {
    id: "universe",
    issue: "06",
    question: "¿Qué portada de juego te detiene en la tienda?",
    options: [
      {
        label: "Una figura solitaria ante un horizonte épico",
        value: "epic",
        genres: ["rpg", "adventure"],
        tags: ["open-world", "atmospheric"],
      },
      {
        label: "Criaturas y magia que no existen en ningún sitio",
        value: "fantasy",
        genres: ["rpg"],
        tags: ["fantasy"],
      },
      {
        label: "Tensión y oscuridad. Algo que pone los pelos de punta",
        value: "horror",
        genres: ["action"],
        tags: ["horror", "dark"],
      },
      {
        label: "Naves, tecnología, futuros que dan miedo",
        value: "scifi",
        genres: ["action", "shooter"],
        tags: ["sci-fi", "space"],
      },
    ],
  },
  {
    id: "era",
    issue: "07",
    question: "¿Qué época del gaming te llama más?",
    options: [
      {
        label: "Lo clásico — píxeles, chiptune, años 90",
        value: "retro",
        genres: ["platformer", "arcade"],
        tags: ["retro", "pixel-graphics"],
        dates: "1980-01-01,2000-12-31",
      },
      {
        label: "La época dorada (PS2, Xbox 360, Wii)",
        value: "golden",
        dates: "2001-01-01,2013-12-31",
      },
      {
        label: "Lo más reciente, máxima calidad",
        value: "modern",
        dates: "2018-01-01,2030-12-31",
      },
      {
        label: "La época no me importa, solo que sea bueno",
        value: "any",
      },
    ],
  },
];

// ─── Lógica de scoring ────────────────────────────────────────────────────────

function buildQueryParams(answers) {
  // Géneros: las preguntas "qué recordarías" y "qué portada te llama" son la señal
  // dominante — definen el tipo de juego. El resto solo añade contexto.
  const genrePriority = ["legacy", "universe", "friday", "death"];
  const genres = [];
  for (const qId of genrePriority) {
    for (const g of answers[qId]?.genres ?? []) {
      if (!genres.includes(g)) genres.push(g);
      if (genres.length >= 2) break;
    }
    if (genres.length >= 2) break;
  }

  // Tags: universo primero (estética concreta), luego contexto social/dificultad/tiempo
  const tagPriority = ["universe", "friday", "death", "time", "legacy", "era"];
  const tags = [];
  for (const qId of tagPriority) {
    for (const t of answers[qId]?.tags ?? []) {
      if (!tags.includes(t)) tags.push(t);
    }
  }

  return {
    genres: genres.join(","),
    tags: tags.slice(0, 3).join(","),
    platforms: answers.platform?.platforms ?? "",
    ordering: answers.time?.ordering ?? "-rating",
    dates: answers.era?.dates ?? "",
  };
}

// ─── Animaciones ──────────────────────────────────────────────────────────────

const slideVariants = {
  enter: (dir) => ({
    x: dir > 0 ? "5%" : "-5%",
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 320, damping: 32 },
  },
  exit: (dir) => ({
    x: dir > 0 ? "-5%" : "5%",
    opacity: 0,
    transition: { duration: 0.16, ease: "easeIn" },
  }),
};

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.08 } },
};

const optionVariant = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.25, 1, 0.5, 1] } },
};

// ─── Barra de progreso ────────────────────────────────────────────────────────

function QuizProgress({ current, total }) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-[10px] uppercase tracking-[0.25em] text-text-tertiary font-medium">
          Pregunta
        </span>
        <span className="text-[10px] uppercase tracking-[0.25em] text-text-tertiary font-medium tabular-nums">
          {current} / {total}
        </span>
      </div>
      <div className="w-full h-px bg-border overflow-hidden">
        <motion.div
          className="h-full bg-accent"
          initial={false}
          animate={{ width: `${(current / total) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
        />
      </div>
    </div>
  );
}

// ─── Tarjeta de pregunta ──────────────────────────────────────────────────────

function QuizQuestion({ question, onAnswer, selectedValue }) {
  return (
    <div className="w-full">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-5 h-[2px] bg-accent" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
          № {question.issue} / {String(QUESTIONS.length).padStart(2, "0")}
        </span>
      </div>

      <h2 className="font-serif text-3xl sm:text-4xl md:text-[2.75rem] text-text leading-tight mb-10">
        {question.question}
      </h2>

      <motion.div variants={staggerContainer} initial="hidden" animate="show">
        {question.options.map((option, i) => {
          const selected = selectedValue === option.value;
          return (
            <motion.button
              key={option.value}
              variants={optionVariant}
              onClick={() => onAnswer(option)}
              className={`w-full text-left py-4 border-b flex items-center justify-between group
                transition-colors duration-150 bg-transparent cursor-pointer
                ${selected
                  ? "border-accent/60 text-text"
                  : "border-border text-text-secondary hover:text-text hover:border-text-tertiary"
                }`}
            >
              <div className="flex items-center gap-4">
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] font-semibold shrink-0 w-4 transition-colors
                    ${selected ? "text-accent" : "text-text-tertiary"}`}
                >
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="text-sm sm:text-base font-medium leading-snug">
                  {option.label}
                </span>
              </div>
              <span
                className={`shrink-0 text-xs ml-4 transition-colors
                  ${selected ? "text-accent" : "text-text-tertiary group-hover:text-text-secondary"}`}
              >
                {selected ? "✓" : "→"}
              </span>
            </motion.button>
          );
        })}
      </motion.div>
    </div>
  );
}

// ─── Loading editorial ────────────────────────────────────────────────────────

function QuizLoading() {
  return (
    <div className="flex flex-col items-center justify-center gap-8 py-24">
      <div className="text-center">
        <div className="flex items-center gap-2 justify-center mb-5">
          <div className="w-5 h-[2px] bg-accent" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
            Redacción
          </span>
          <div className="w-5 h-[2px] bg-accent" />
        </div>
        <h2 className="font-serif text-3xl text-text mb-2">
          Consultando el archivo…
        </h2>
        <p className="text-sm text-text-tertiary">
          Buscando tu próxima obsesión
        </p>
      </div>

      <div className="flex gap-2.5">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-accent"
            animate={{ opacity: [0.2, 1, 0.2] }}
            transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.22 }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Tarjeta de juego ─────────────────────────────────────────────────────────

function GameCard({ game, featured = false }) {
  const score = game.metacritic;
  const scoreColor =
    score >= 80 ? "text-green-400" : score >= 60 ? "text-yellow-400" : "text-text-secondary";

  return (
    <a
      href={`https://rawg.io/games/${game.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      className="block group no-underline"
    >
      <div className="relative overflow-hidden bg-surface aspect-video">
        {game.background_image ? (
          <img
            src={game.background_image}
            alt={game.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-elevated">
            <span className="text-text-tertiary text-[10px] uppercase tracking-wider">
              Sin imagen
            </span>
          </div>
        )}
        {score && (
          <div className="absolute top-3 right-3 bg-bg/85 backdrop-blur-sm px-2 py-1">
            <span className={`text-xs font-bold tabular-nums ${scoreColor}`}>{score}</span>
          </div>
        )}
      </div>

      <div className="pt-3">
        {game.genres?.length > 0 && (
          <div className="flex flex-wrap gap-x-2 gap-y-0.5 mb-1.5">
            {game.genres.slice(0, 3).map((g) => (
              <span key={g.id} className="text-[9px] uppercase tracking-[0.2em] text-text-tertiary">
                {g.name}
              </span>
            ))}
          </div>
        )}

        <h3
          className={`font-serif text-text group-hover:text-accent transition-colors leading-tight
            ${featured ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"}`}
        >
          {game.name}
        </h3>

        <div className="flex items-center gap-3 mt-1.5">
          {game.released && (
            <span className="text-[11px] text-text-tertiary">
              {new Date(game.released).getFullYear()}
            </span>
          )}
          {game.playtime > 0 && (
            <span className="text-[11px] text-text-tertiary">{game.playtime}h avg</span>
          )}
          {game.rating > 0 && (
            <span className="inline-flex items-center gap-1 text-[11px] text-text-tertiary">
              <Star className="w-2.5 h-2.5 fill-current" />
              {game.rating.toFixed(1)}
            </span>
          )}
        </div>
      </div>
    </a>
  );
}

// ─── Resultados ───────────────────────────────────────────────────────────────

function QuizResults({ games, onReset }) {
  const [featured, ...alternatives] = games;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
    >
      <div className="flex items-center gap-2 mb-3">
        <div className="w-5 h-[2px] bg-accent" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
          Recomendación
        </span>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl text-text mb-1">
        Tu próxima <em className="text-accent not-italic">obsesión</em>
      </h2>
      <p className="text-sm text-text-tertiary mb-10">
        Basado en tus respuestas · Puntuaciones de la crítica
      </p>

      {featured && (
        <div className="mb-12 border-b border-border pb-12">
          <GameCard game={featured} featured />
        </div>
      )}

      {alternatives.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[10px] uppercase tracking-[0.25em] text-text-tertiary font-medium">
              También podrías disfrutar
            </span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8">
            {alternatives.slice(0, 3).map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      )}

      <div className="mt-14 pt-8 border-t border-border">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em]
            font-semibold text-text-tertiary hover:text-text border-b border-text-tertiary
            hover:border-text pb-0.5 transition-colors bg-transparent cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" strokeWidth={2.5} />
          Repetir el test
        </button>
      </div>
    </motion.div>
  );
}

// ─── Error ────────────────────────────────────────────────────────────────────

function QuizError({ message, onReset }) {
  const isApiKey = message?.includes("API");
  return (
    <div className="py-20 space-y-4">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-5 h-[2px] bg-accent" />
        <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
          Error
        </span>
      </div>
      <p className="font-serif text-2xl text-text">Algo ha fallado</p>
      <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
        {isApiKey
          ? "La API de RAWG no está configurada. Añade RAWG_API_KEY a tu archivo .env y reinicia el servidor."
          : (message || "Error desconocido al contactar con el servidor.")}
      </p>
      <button
        onClick={onReset}
        className="mt-6 inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.12em]
          font-semibold text-accent border-b border-accent pb-0.5 bg-transparent cursor-pointer"
      >
        <RotateCcw className="w-3 h-3" strokeWidth={2.5} />
        Intentar de nuevo
      </button>
    </div>
  );
}

// ─── Intro ────────────────────────────────────────────────────────────────────

function QuizIntro({ onStart }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="min-h-[calc(100vh-8rem)] flex flex-col justify-center"
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-5 h-[2px] bg-accent" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-accent font-medium">
            Especial · ByteHub
          </span>
        </div>

        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl text-text leading-[1.05] mb-6">
          ¿Cuál es tu{" "}
          <em className="text-accent not-italic">próximo</em>
          <br />
          juego?
        </h1>

        <p className="text-base sm:text-lg text-text-secondary leading-relaxed mb-10 max-w-md">
          Seis preguntas sobre tu forma de jugar. Una recomendación pensada para ti.
          Sin algoritmos opacos — solo criterio editorial.
        </p>

        <div className="flex flex-col gap-6">
          <button
            onClick={onStart}
            className="inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.15em]
              font-semibold text-text border-b-2 border-accent pb-1 self-start
              hover:text-accent transition-colors bg-transparent cursor-pointer"
          >
            Comenzar el test
            <span className="text-accent text-base">→</span>
          </button>

          <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-[0.2em] text-text-tertiary">
              6 preguntas
            </span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-text-tertiary">
              ~2 minutos
            </span>
            <span className="w-1 h-1 rounded-full bg-border" />
            <span className="text-[10px] uppercase tracking-[0.2em] text-text-tertiary">
              Datos de RAWG.io
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Página principal ─────────────────────────────────────────────────────────

export function Quiz() {
  const [phase, setPhase] = useState("intro"); // intro | quiz | loading | results | error
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [answers, setAnswers] = useState({});
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  const currentQuestion = QUESTIONS[step];

  const handleAnswer = async (option) => {
    const newAnswers = { ...answers, [currentQuestion.id]: option };
    setAnswers(newAnswers);

    await new Promise((r) => setTimeout(r, 180));

    if (step < QUESTIONS.length - 1) {
      setDirection(1);
      setStep((s) => s + 1);
    } else {
      fetchRecommendations(newAnswers);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setDirection(-1);
      setStep((s) => s - 1);
    }
  };

  const fetchRecommendations = async (finalAnswers) => {
    setPhase("loading");
    const params = buildQueryParams(finalAnswers);

    try {
      const query = new URLSearchParams();
      if (params.genres) query.set("genres", params.genres);
      if (params.tags) query.set("tags", params.tags);
      if (params.platforms) query.set("platforms", params.platforms);
      if (params.ordering) query.set("ordering", params.ordering);
      if (params.dates) query.set("dates", params.dates);

      const res = await fetch(`${API_URL}/api/games/recommend?${query}`);
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.message || `Error ${res.status}`);
      }
      const data = await res.json();

      if (!Array.isArray(data) || data.length === 0) {
        throw new Error("No se encontraron juegos con estos criterios.");
      }

      setResults(data);
      setPhase("results");
    } catch (err) {
      setError(err.message || "Error desconocido");
      setPhase("error");
    }
  };

  const handleReset = () => {
    setPhase("intro");
    setStep(0);
    setDirection(1);
    setAnswers({});
    setResults([]);
    setError("");
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="page-container py-12 sm:py-16">

        {/* Nav breadcrumb */}
        {phase !== "intro" && (
          <div className="mb-10">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em]
                text-text-tertiary hover:text-text no-underline transition-colors"
            >
              <ArrowLeft className="w-3 h-3" strokeWidth={2} />
              Inicio
            </Link>
          </div>
        )}

        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <QuizIntro key="intro" onStart={() => setPhase("quiz")} />
          )}

          {phase === "quiz" && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl"
            >
              <div className="mb-12">
                <QuizProgress current={step + 1} total={QUESTIONS.length} />
              </div>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <QuizQuestion
                    question={currentQuestion}
                    onAnswer={handleAnswer}
                    selectedValue={answers[currentQuestion.id]?.value}
                  />
                </motion.div>
              </AnimatePresence>

              {step > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-10"
                >
                  <button
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em]
                      text-text-tertiary hover:text-text bg-transparent border-none cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-3 h-3" strokeWidth={2} />
                    Anterior
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}

          {phase === "loading" && <QuizLoading key="loading" />}

          {phase === "results" && (
            <motion.div key="results" className="max-w-4xl">
              <QuizResults games={results} onReset={handleReset} />
            </motion.div>
          )}

          {phase === "error" && (
            <motion.div key="error" className="max-w-2xl">
              <QuizError message={error} onReset={handleReset} />
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
