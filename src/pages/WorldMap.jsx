import { useState, useEffect } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";
import { X, Plus, Trash2, MapPin, Pencil } from "lucide-react";
import { API_URL } from "../config";

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const GameCard = ({ game, isAdmin, onDelete, onEdit }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="bg-bg/50 border border-border rounded-lg p-4 flex gap-4 hover:border-accent/30 transition-colors group cursor-pointer"
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <img
        src={
          game.image && game.image.startsWith("http")
            ? game.image
            : `${API_URL}${game.image}`
        }
        alt={game.title}
        className="w-24 h-32 object-cover rounded-md bg-surface shrink-0"
        onError={(e) => {
          e.target.onerror = null;
          e.target.src =
            "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMjQgMzIiIGZpbGw9IiMxYTFhMWEiPjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIzMiIgZmlsbD0iIzFhMWExYSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAsIDQpIj48cGF0aCBkPSJNMiAxMmMwLTQgMy03IDctN2g2YzQgMCA3IDMgNyA3IDAgMi41LTEuNSA0LjUtMy41IDUuNWwtMS41LjVWMTdjMCAxLjUtMS41IDMtMyAzSDljLTEuNSAwLTMtMS41LTMtM3YtMWwtMS41LS41QzMuNSAxNSAyLjUgMTMuNSAyIDEyeiIgc3Ryb2tlPSIjNTI1MjUyIiBzdHJva2Utd2lkdGg9IjEuNSIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik02IDExaDQiIHN0cm9rZT0iIzUyNTI1MiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik04IDl2NCIgc3Ryb2tlPSIjNTI1MjUyIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iMTUiIGN5PSIxMiIgcj0iMS41IiBmaWxsPSIjNTI1MjUyIi8+PGNpcmNsZSBjeD0iMTgiIGN5PSIxMCIgcj0iMS41IiBmaWxsPSIjNTI1MjUyIi8+PHBhdGggZD0iTTEyIDV2MyIgc3Ryb2tlPSIjNTI1MjUyIiBzdHJva2Utd2lkdGg9IjEuNSIvPjwvZz48L3N2Zz4=";
        }}
      />
      <div className="grow">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-text group-hover:text-accent transition-colors">
              {game.title}
            </h3>
            <p className="text-sm text-text-tertiary mb-2">
              {game.developer} • {game.releaseDate}
            </p>
          </div>
          {isAdmin && (
            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(game);
                }}
                className="text-text-tertiary hover:text-accent p-1 rounded transition-colors"
                title="Editar juego"
              >
                <Pencil size={18} />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(game._id);
                }}
                className="text-text-tertiary hover:text-red-400 p-1 rounded transition-colors"
                title="Eliminar juego"
              >
                <Trash2 size={18} />
              </button>
            </div>
          )}
        </div>
        <p
          className={`text-text-secondary text-sm ${isExpanded ? "" : "line-clamp-3"}`}
        >
          {game.description}
        </p>
      </div>
    </div>
  );
};

export function WorldMap() {
  const [isDark, setIsDark] = useState(
    !document.documentElement.classList.contains("light"),
  );
  const [games, setGames] = useState([]);
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [editingGameId, setEditingGameId] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    developer: "",
    releaseDate: "",
    image: null,
  });
  const [previewImage, setPreviewImage] = useState(null);

  const fetchGames = async () => {
    try {
      const response = await fetch(`${API_URL}/api/games`);
      const data = await response.json();
      setGames(data);
    } catch (error) {
      console.error("Error fetching games:", error);
    }
  };

  useEffect(() => {
    const observer = new MutationObserver(() =>
      setIsDark(!document.documentElement.classList.contains("light")),
    );
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchGames();
    const userInfo = localStorage.getItem("userInfo");
    if (userInfo) {
      const user = JSON.parse(userInfo);
      setIsAdmin(user.isAdmin);
    }
  }, []);

  const handleCountryClick = (geo) => {
    const { name, iso_a3 } = geo.properties; // Check if your topojson has iso_a3 or try to match by name
    // Usually name is safer for display, but code is better for storage.
    // Let's use name for now as it's easier to match if the topojson properties vary.
    // Actually standard topojson has NAME and ISO_A3.

    // Let's use name as the key for simplicity in display, but we should store consistent values.
    // I will use the country name from the map properties.

    setSelectedCountry({ name, code: iso_a3 });
    setIsModalOpen(true);
    setIsAddMode(false);
    setEditingGameId(null);
  };

  const handleEditGame = (game) => {
    setFormData({
      title: game.title,
      description: game.description,
      developer: game.developer,
      releaseDate: game.releaseDate,
      image: null,
    });
    setPreviewImage(
      game.image && game.image.startsWith("http")
        ? game.image
        : `${API_URL}${game.image}`,
    );
    setEditingGameId(game._id);
    setIsAddMode(true);
  };

  const handleAddGame = async (e) => {
    e.preventDefault();
    if (!selectedCountry) return;

    // Image is now optional
    /*
    if (!formData.image) {
      alert("La imagen es obligatoria. Por favor selecciona una imagen.");
      return;
    }
    */

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const token = userInfo?.token;

    const data = new FormData();
    data.append("title", formData.title);
    data.append("country", selectedCountry.name); // Using name for consistency with display
    data.append("description", formData.description);
    data.append("developer", formData.developer);
    data.append("releaseDate", formData.releaseDate);
    if (formData.image) {
      data.append("image", formData.image);
    }

    try {
      const url = editingGameId
        ? `${API_URL}/api/games/${editingGameId}`
        : `${API_URL}/api/games`;

      const method = editingGameId ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: data,
      });

      let responseData;
      try {
        responseData = await response.json();
      } catch (e) {
        console.error("Error parsing JSON response:", e);
        responseData = { message: "Error inesperado del servidor" };
      }

      if (response.ok) {
        fetchGames();
        setIsAddMode(false);
        setEditingGameId(null);
        setFormData({
          title: "",
          description: "",
          developer: "",
          releaseDate: "",
          image: null,
        });
        setPreviewImage(null);
      } else {
        alert(
          responseData.message ||
            (editingGameId
              ? "Error al actualizar el videojuego"
              : "Error al añadir el videojuego"),
        );
      }
    } catch (error) {
      console.error("Error saving game:", error);
      alert("Error de conexión al servidor");
    }
  };

  const handleDeleteGame = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este juego?"))
      return;

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const token = userInfo?.token;

    try {
      const response = await fetch(`${API_URL}/api/games/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        fetchGames();
      } else {
        alert("Error al eliminar el videojuego");
      }
    } catch (error) {
      console.error("Error deleting game:", error);
    }
  };

  const countryGames = games.filter(
    (game) =>
      game.country === selectedCountry?.name ||
      game.country === selectedCountry?.code,
  );

  return (
    <div className="page-container py-8 min-h-screen">
      <div className="mb-8 pt-8">
        <div className="border-b border-border pb-3 mb-4">
          <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-medium">
            Cartografía
          </span>
          <h1 className="font-serif text-3xl text-text mt-1">
            Mapa de Videojuegos
          </h1>
        </div>
        <p className="text-text-secondary max-w-2xl leading-relaxed">
          Explora el mundo y descubre los videojuegos desarrollados en cada
          país.
        </p>
      </div>

      <div
        className="border border-border rounded-xl overflow-hidden h-150 relative"
        style={{ background: isDark ? "#171614" : "#f2efe9" }}
      >
        <ComposableMap
          projectionConfig={{ scale: 147 }}
          className="w-full h-full"
          style={{ background: "transparent" }}
        >
          <ZoomableGroup>
            <Geographies geography={geoUrl}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const hasGames = games.some(
                    (g) => g.country === geo.properties.name,
                  );

                  const fill = hasGames
                    ? isDark
                      ? "#7a2e1e"
                      : "#b5432a"
                    : isDark
                      ? "#2e2b27"
                      : "#d4cfc6";
                  const stroke = isDark ? "#3d3833" : "#c0b9b0";
                  const hoverFill = isDark ? "#b5432a" : "#8f2d1a";
                  const hoverStroke = isDark ? "#9a3822" : "#72231a";

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      onClick={() => handleCountryClick(geo)}
                      style={{
                        default: {
                          fill,
                          stroke,
                          strokeWidth: 0.5,
                          outline: "none",
                        },
                        hover: {
                          fill: hoverFill,
                          stroke: hoverStroke,
                          strokeWidth: 0.75,
                          outline: "none",
                          cursor: "pointer",
                        },
                        pressed: {
                          fill: hoverStroke,
                          stroke: hoverStroke,
                          strokeWidth: 0.75,
                          outline: "none",
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>
      </div>

      {/* Modal/Panel for Country Details */}
      {isModalOpen && selectedCountry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-surface border border-border rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl animate-slide-up">
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between sticky top-0 bg-surface z-10">
              <div className="flex items-center gap-3">
                <MapPin className="text-accent w-6 h-6" />
                <h2 className="text-2xl font-bold text-text">
                  {selectedCountry.name}
                </h2>
              </div>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  setIsAddMode(false);
                }}
                className="text-text-tertiary hover:text-text hover:bg-white/5 p-2 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Content */}
            <div className="p-6 grow">
              {isAdmin && !isAddMode && (
                <button
                  onClick={() => {
                    setIsAddMode(true);
                    setEditingGameId(null);
                    setFormData({
                      title: "",
                      description: "",
                      developer: "",
                      releaseDate: "",
                      image: null,
                    });
                    setPreviewImage(null);
                  }}
                  className="w-full mb-6 py-3 px-4 bg-accent/10 border border-accent/20 hover:bg-accent/20 text-accent rounded-lg flex items-center justify-center gap-2 transition-all group"
                >
                  <Plus
                    size={20}
                    className="group-hover:scale-110 transition-transform"
                  />
                  Añadir Videojuego a {selectedCountry.name}
                </button>
              )}

              {isAddMode ? (
                <form onSubmit={handleAddGame} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Título
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:border-accent outline-none"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Desarrollador
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:border-accent outline-none"
                      value={formData.developer}
                      onChange={(e) =>
                        setFormData({ ...formData, developer: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Fecha de Lanzamiento
                    </label>
                    <input
                      type="text"
                      placeholder="Ej: 2023, 12 Mayo 2024"
                      className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:border-accent outline-none"
                      value={formData.releaseDate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          releaseDate: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Descripción
                    </label>
                    <textarea
                      required
                      className="w-full px-3 py-2 bg-bg border border-border rounded-md text-text focus:border-accent outline-none min-h-25"
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          description: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Imagen
                    </label>
                    <div className="flex items-center gap-4">
                      <label className="cursor-pointer bg-white/5 border border-white/10 hover:bg-white/10 px-4 py-2 rounded-lg text-sm text-text-secondary transition-colors">
                        Seleccionar archivo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                              setFormData({ ...formData, image: file });
                              setPreviewImage(URL.createObjectURL(file));
                            }
                          }}
                        />
                      </label>
                      {previewImage && (
                        <img
                          src={previewImage}
                          alt="Preview"
                          className="h-12 w-12 object-cover rounded-md border border-white/10"
                        />
                      )}
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <button
                      type="button"
                      onClick={() => {
                        setIsAddMode(false);
                        setEditingGameId(null);
                        setFormData({
                          title: "",
                          description: "",
                          developer: "",
                          releaseDate: "",
                          image: null,
                        });
                        setPreviewImage(null);
                      }}
                      className="flex-1 py-2 px-4 border border-border rounded-lg text-text-secondary hover:bg-white/5 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2 px-4 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors font-medium"
                    >
                      {editingGameId ? "Actualizar Juego" : "Guardar Juego"}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="grid gap-4">
                  {countryGames.length > 0 ? (
                    countryGames.map((game) => (
                      <GameCard
                        key={game._id}
                        game={game}
                        isAdmin={isAdmin}
                        onDelete={handleDeleteGame}
                        onEdit={handleEditGame}
                      />
                    ))
                  ) : (
                    <div className="text-center py-12 text-text-tertiary">
                      <p className="mb-2">
                        No hay juegos registrados en {selectedCountry.name}{" "}
                        todavía.
                      </p>
                      {isAdmin && (
                        <p className="text-sm">¡Sé el primero en añadir uno!</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
