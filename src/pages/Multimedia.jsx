import { useState, useEffect, useCallback } from "react";
import { Plus, Trash2, X, Play, Music, Mic } from "lucide-react";
import { API_URL } from "../config";

export function Multimedia() {
  const [activeTab, setActiveTab] = useState("videos");
  const [items, setItems] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Video Form
  const [videoForm, setVideoForm] = useState({
    title: "",
    description: "",
    video: null,
  });

  // Podcast Form
  const [podcastForm, setPodcastForm] = useState({
    title: "",
    description: "",
    audio: null,
    image: null,
  });

  const fetchItems = useCallback(async () => {
    try {
      const endpoint = activeTab === "videos" ? "/api/videos" : "/api/podcasts";
      const response = await fetch(`${API_URL}${endpoint}`);
      if (response.ok) {
        const data = await response.json();
        setItems(Array.isArray(data) ? data : []);
      } else {
        setItems([]);
        console.error(`Error fetching ${activeTab}: ${response.status}`);
      }
    } catch (error) {
      console.error(`Error fetching ${activeTab}:`, error);
      setItems([]);
    }
  }, [activeTab]);

  useEffect(() => {
    fetchItems();
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (userInfo && userInfo.isAdmin) {
      setIsAdmin(true);
    }
  }, [fetchItems]);

  const handleDelete = async (id) => {
    if (
      !window.confirm(
        `¿Estás seguro de que quieres eliminar este ${activeTab === "videos" ? "video" : "podcast"}?`,
      )
    )
      return;

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    try {
      const endpoint =
        activeTab === "videos" ? `/api/videos/${id}` : `/api/podcasts/${id}`;
      const response = await fetch(`${API_URL}${endpoint}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });

      if (response.ok) {
        setItems(items.filter((item) => item._id !== id));
      } else {
        alert("Error al eliminar");
      }
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  const handleVideoSubmit = async (e) => {
    e.preventDefault();
    if (!videoForm.video) {
      alert("Por favor selecciona un video");
      return;
    }

    setIsLoading(true);
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const data = new FormData();
    data.append("title", videoForm.title);
    data.append("description", videoForm.description);
    data.append("video", videoForm.video);

    try {
      const response = await fetch(`${API_URL}/api/videos`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: data,
      });

      if (response.ok) {
        setIsModalOpen(false);
        setVideoForm({ title: "", description: "", video: null });
        fetchItems();
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Error al subir el video");
      }
    } catch (error) {
      console.error("Error uploading video:", error);
      alert("Error al subir el video");
    } finally {
      setIsLoading(false);
    }
  };

  const handlePodcastSubmit = async (e) => {
    e.preventDefault();
    if (!podcastForm.audio) {
      alert("Por favor selecciona un archivo de audio");
      return;
    }

    setIsLoading(true);
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const data = new FormData();
    data.append("title", podcastForm.title);
    data.append("description", podcastForm.description);
    data.append("audio", podcastForm.audio);
    if (podcastForm.image) {
      data.append("image", podcastForm.image);
    }

    try {
      const response = await fetch(`${API_URL}/api/podcasts`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
        body: data,
      });

      if (response.ok) {
        setIsModalOpen(false);
        setPodcastForm({
          title: "",
          description: "",
          audio: null,
          image: null,
        });
        fetchItems();
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Error al subir el podcast");
      }
    } catch (error) {
      console.error("Error uploading podcast:", error);
      alert("Error al subir el podcast");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      <div className="page-container pt-20 pb-12">
        <div className="mb-8">
          <div className="border-b border-border pb-3 mb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-accent font-medium">Multimedia</span>
            <div className="flex items-end justify-between mt-1">
              <h1 className="font-serif text-3xl text-text">Videos y Podcasts</h1>
              <div className="flex gap-3 items-center">
                {/* Tab Switcher */}
                <div className="bg-surface border border-border rounded-lg p-1 flex">
                  <button
                    onClick={() => setActiveTab("videos")}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === "videos"
                        ? "bg-accent text-white shadow-sm"
                        : "text-text-secondary hover:text-text hover:bg-bg"
                    }`}
                  >
                    Videos
                  </button>
                  <button
                    onClick={() => setActiveTab("podcasts")}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                      activeTab === "podcasts"
                        ? "bg-accent text-white shadow-sm"
                        : "text-text-secondary hover:text-text hover:bg-bg"
                    }`}
                  >
                    Podcasts
                  </button>
                </div>

                {isAdmin && (
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg transition-colors shadow-lg shadow-accent/20"
                  >
                    <Plus size={20} />
                    <span className="hidden sm:inline">
                      Añadir {activeTab === "videos" ? "Video" : "Podcast"}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item._id}
              className="bg-surface border border-border rounded-xl overflow-hidden group hover:border-accent/30 transition-all hover:shadow-lg"
            >
              {activeTab === "videos" ? (
                // Video Card
                <>
                  <div className="aspect-video bg-black relative">
                    <video
                      src={
                        item.url && item.url.startsWith("http")
                          ? item.url
                          : `${API_URL}${item.url}`
                      }
                      controls
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start gap-4">
                      <h3 className="text-lg font-bold text-text mb-1 line-clamp-1">
                        {item.title}
                      </h3>
                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="text-text-tertiary hover:text-red-500 transition-colors p-1"
                          title="Eliminar video"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                    <p className="text-text-secondary text-sm line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </>
              ) : (
                // Podcast Card
                <>
                  <div className="aspect-square bg-bg relative overflow-hidden group-hover:scale-[1.02] transition-transform duration-500">
                    {item.imageUrl ? (
                      <img
                        src={
                          item.imageUrl.startsWith("http")
                            ? item.imageUrl
                            : `${API_URL}${item.imageUrl}`
                        }
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-accent/10">
                        <Mic className="w-20 h-20 text-accent opacity-50" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-accent text-white flex items-center justify-center shadow-xl transform scale-50 group-hover:scale-100 transition-transform">
                        <Music size={32} />
                      </div>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex justify-between items-start gap-4 mb-2">
                      <h3 className="text-lg font-bold text-text line-clamp-1">
                        {item.title}
                      </h3>
                      {isAdmin && (
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="text-text-tertiary hover:text-red-500 transition-colors p-1"
                          title="Eliminar podcast"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                    <p className="text-text-secondary text-sm line-clamp-2 mb-4">
                      {item.description}
                    </p>
                    <audio
                      src={
                        item.audioUrl && item.audioUrl.startsWith("http")
                          ? item.audioUrl
                          : `${API_URL}${item.audioUrl}`
                      }
                      controls
                      className="w-full"
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-20 bg-surface/30 rounded-2xl border border-dashed border-border mt-8">
            <div className="w-16 h-16 rounded-full bg-bg flex items-center justify-center mx-auto mb-4">
              {activeTab === "videos" ? (
                <Play className="text-text-tertiary" />
              ) : (
                <Mic className="text-text-tertiary" />
              )}
            </div>
            <p className="text-text-secondary text-lg font-medium">
              No hay {activeTab} disponibles todavía.
            </p>
            <p className="text-text-tertiary text-sm mt-1">
              ¡Sé el primero en subir contenido!
            </p>
          </div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-border rounded-xl w-full max-w-lg p-6 relative animate-fade-in shadow-2xl">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-text-tertiary hover:text-text transition-colors bg-bg/50 p-1 rounded-full hover:bg-bg"
              >
                <X size={20} />
              </button>

              <h2 className="text-2xl font-bold text-text mb-6 flex items-center gap-2">
                {activeTab === "videos" ? (
                  <Play className="text-accent" />
                ) : (
                  <Mic className="text-accent" />
                )}
                Añadir Nuevo {activeTab === "videos" ? "Video" : "Podcast"}
              </h2>

              {activeTab === "videos" ? (
                // Video Form
                <form onSubmit={handleVideoSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Título
                    </label>
                    <input
                      type="text"
                      required
                      value={videoForm.title}
                      onChange={(e) =>
                        setVideoForm({ ...videoForm, title: e.target.value })
                      }
                      className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent transition-colors"
                      placeholder="Título del video"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Descripción
                    </label>
                    <textarea
                      required
                      value={videoForm.description}
                      onChange={(e) =>
                        setVideoForm({
                          ...videoForm,
                          description: e.target.value,
                        })
                      }
                      className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent h-32 resize-none transition-colors"
                      placeholder="Descripción del video..."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Archivo de Video
                    </label>
                    <div className="relative">
                      <input
                        type="file"
                        accept="video/*"
                        onChange={(e) =>
                          setVideoForm({
                            ...videoForm,
                            video: e.target.files[0],
                          })
                        }
                        className="hidden"
                        id="video-upload"
                      />
                      <label
                        htmlFor="video-upload"
                        className="flex items-center justify-center w-full border-2 border-dashed border-border hover:border-accent rounded-lg p-8 cursor-pointer transition-all group hover:bg-accent/5"
                      >
                        <div className="text-center">
                          {videoForm.video ? (
                            <p className="text-accent font-medium bg-accent/10 px-3 py-1 rounded-full">
                              {videoForm.video.name}
                            </p>
                          ) : (
                            <>
                              <div className="w-12 h-12 rounded-full bg-bg flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-sm">
                                <Play className="w-6 h-6 text-text-tertiary group-hover:text-accent" />
                              </div>
                              <p className="text-text-secondary text-sm group-hover:text-text transition-colors">
                                Click para seleccionar video
                              </p>
                            </>
                          )}
                        </div>
                      </label>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 px-4 py-2 border border-border rounded-lg text-text hover:bg-bg/50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Subiendo...
                        </>
                      ) : (
                        "Publicar Video"
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                // Podcast Form
                <form onSubmit={handlePodcastSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Título
                    </label>
                    <input
                      type="text"
                      required
                      value={podcastForm.title}
                      onChange={(e) =>
                        setPodcastForm({
                          ...podcastForm,
                          title: e.target.value,
                        })
                      }
                      className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent transition-colors"
                      placeholder="Título del podcast"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                      Descripción
                    </label>
                    <textarea
                      required
                      value={podcastForm.description}
                      onChange={(e) =>
                        setPodcastForm({
                          ...podcastForm,
                          description: e.target.value,
                        })
                      }
                      className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent h-32 resize-none transition-colors"
                      placeholder="Descripción del episodio..."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1">
                        Audio (MP3, WAV)
                      </label>
                      <div className="relative h-full">
                        <input
                          type="file"
                          accept="audio/*"
                          onChange={(e) =>
                            setPodcastForm({
                              ...podcastForm,
                              audio: e.target.files[0],
                            })
                          }
                          className="hidden"
                          id="audio-upload"
                        />
                        <label
                          htmlFor="audio-upload"
                          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border hover:border-accent rounded-lg p-4 cursor-pointer transition-all group hover:bg-accent/5"
                        >
                          {podcastForm.audio ? (
                            <p className="text-accent font-medium text-xs text-center break-all">
                              {podcastForm.audio.name}
                            </p>
                          ) : (
                            <>
                              <Mic className="w-8 h-8 text-text-tertiary group-hover:text-accent mb-2 transition-colors" />
                              <p className="text-text-secondary text-xs text-center">
                                Subir Audio
                              </p>
                            </>
                          )}
                        </label>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-secondary mb-1">
                        Portada (Opcional)
                      </label>
                      <div className="relative h-full">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) =>
                            setPodcastForm({
                              ...podcastForm,
                              image: e.target.files[0],
                            })
                          }
                          className="hidden"
                          id="cover-upload"
                        />
                        <label
                          htmlFor="cover-upload"
                          className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border hover:border-accent rounded-lg p-4 cursor-pointer transition-all group hover:bg-accent/5"
                        >
                          {podcastForm.image ? (
                            <div className="w-full h-full relative">
                              <img
                                src={URL.createObjectURL(podcastForm.image)}
                                alt="Preview"
                                className="w-full h-full object-cover rounded-md opacity-80"
                              />
                            </div>
                          ) : (
                            <>
                              <Music className="w-8 h-8 text-text-tertiary group-hover:text-accent mb-2 transition-colors" />
                              <p className="text-text-secondary text-xs text-center">
                                Subir Portada
                              </p>
                            </>
                          )}
                        </label>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="flex-1 px-4 py-2 border border-border rounded-lg text-text hover:bg-bg/50 transition-colors"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="flex-1 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-accent/20"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          Subiendo...
                        </>
                      ) : (
                        "Publicar Podcast"
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
