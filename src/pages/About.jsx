import { useMemo } from "react";
import { Linkedin } from "lucide-react";

export function About() {
  const team = useMemo(
    () => [
      {
        name: "Diego García",
        bio: "Hola soy Diego, actual responsable de IT en Maflow Spain Automotive, donde gestiono proyectos de desarrollo de software, infraestructura de servidores y redes con experiencia en entornos empresariales. A nivel personal, soy un apasionado del deporte: últimamente estoy muy aficionado al esquí y al pádel. En mis ratos libres, me gusta jugar videojuegos de mundo abierto y supervivencia como Minecraft y juegos de móvil como Clash of Clans.",
        photo: "/media/FotoDiego.jpeg",
        linkedin: "https://www.linkedin.com/in/diego-garcia-nino/",
      },
      {
        name: "David García",
        bio: "Soy David García, a nivel profesional actualmente me encuentro desarrollando agentes de Inteligencia Artificial (con Agent Development Kit de Google) en CIC Consulting Informático situado en PCTCAN. A nivel académico estoy cursando el último año de Ingeniería Informática. Y por último a nivel personal me gusta pasar tiempo de calidad con mi entorno más cercano.",
        photo: "/media/FotoDavid.jpeg",
        linkedin: "https://www.linkedin.com/in/david-garc%C3%ADa-costa//",
      },
      {
        name: "Raúl Pelayo",
        bio: "Hola, soy Raúl, estudiante de Ingeniería Informática con mucha ambición por el mundo de los videojuegos. Desde hace tiempo he querido dedicarme profesionalmente al desarrollo de estos, y por eso uno de mis hobbies es pasar el rato jugando videojuegos de todo tipo.",
        photo: "/media/FotoPelayo.jpeg",
        linkedin:
          "https://www.linkedin.com/in/ra%C3%BAl-pelayo-paraja-86ba15383/",
      },
      {
        name: "Álvaro Lostal",
        bio: "Soy Álvaro, estudiante de Ingeniería Informática. Me gusta encontrar conexiones entre sistemas, música y diseño. Básicamente, entender cómo funcionan las cosas por debajo. Valoro el diseño minimalista, y trato de aplicar esa misma coherencia a todo lo que hago. Las cosas que mejor funcionan son las que no necesitan gritar.",
        photo: "/media/FotoLostal.jpeg",
        linkedin: "https://www.linkedin.com/in/alvarolostal/",
      },
      {
        name: "Daniel Puente",
        bio: "Soy Dani, estudiante de Ingeniería Informática, actualmente me encuentro realizando prácticas en Soincon (Guarnizo) y trabajando como camarero los días festivos en Puente Viesgo. En lo personal, soy una persona curiosa, deportista y con un espíritu aventurero que disfruta perdiéndose en la naturaleza. Me apasiona el mundo animal y, en mis ratos libres, me gusta jugar juegos de estrategia y acción como ARK o Rainbow Six Siege.",
        photo: "/media/FotoDaniel.jpeg",
        linkedin:
          "https://www.linkedin.com/in/daniel-puente-sara%C3%B1ana-8272ab3b2/",
      },
    ],
    [],
  );

  function TeamMemberCard({ member }) {
    return (
      <div className="bg-surface border border-border rounded-xl p-6 hover:border-accent/30 transition-colors h-full flex flex-col md:flex-row items-start md:items-center gap-6">
        <a
          href={
            member.linkedin ||
            `https://www.linkedin.com/search/results/all/?keywords=${encodeURIComponent(member.name)}`
          }
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Abrir LinkedIn de ${member.name}`}
          title={`Abrir LinkedIn de ${member.name}`}
          className="inline-block relative group shrink-0"
        >
          <img
            src={member.photo}
            alt={member.name}
            className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-border group-hover:border-accent/50 transition-colors cursor-pointer"
          />
          <span
            className="absolute -bottom-1 -right-1 bg-bg text-accent border border-border rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
            aria-hidden="true"
          >
            <Linkedin className="h-3 w-3" strokeWidth={2} />
          </span>
        </a>
        <div className="flex-1 text-left">
          <h3 className="text-lg font-semibold text-text">{member.name}</h3>
          <p className="mt-2 text-text-secondary text-sm leading-6">
            {member.bio}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="page-container pt-16 pb-10">
        <div className="border-b border-border pb-3 mb-6">
          <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-medium">
            Equipo
          </span>
          <h1 className="font-serif text-3xl text-text mt-1">Quiénes Somos</h1>
        </div>
        <p className="text-text-secondary max-w-3xl leading-relaxed">
          ByteHub es un proyecto creado por cinco entusiastas del gaming y la
          cultura digital. Contamos historias, analizamos lanzamientos y
          celebramos a la comunidad con un enfoque moderno y cercano.
        </p>
      </section>

      <section className="page-container">
        <div className="relative overflow-hidden rounded-xl border border-border">
          <img
            src="/media/FotoEquipo.jpeg"
            alt="Equipo ByteHub"
            className="w-full h-80 md:h-105 object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-bg/70 to-transparent" />
          <div className="absolute bottom-6 left-6">
            <span className="inline-flex items-center gap-2 bg-bg/80 backdrop-blur-sm text-text-secondary px-4 py-2 rounded-md border border-border text-sm">
              Equipo ByteHub
            </span>
          </div>
        </div>
      </section>

      <section className="page-container py-14">
        <h2 className="text-2xl font-serif text-text mb-8 border-l-2 border-accent pl-4">
          Integrantes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {team.map((member) => (
            <TeamMemberCard key={member.name} member={member} />
          ))}
        </div>
      </section>
    </div>
  );
}
