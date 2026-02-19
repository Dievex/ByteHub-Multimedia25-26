import { useState, useEffect } from "react";
import { Plus, Trash2, X, Play } from "lucide-react";
import { API_URL } from "../config";

export function Videos() {
  const [videos, setVideos] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    video: null,
  });

  useEffect(() => {
    fetchVideos();
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    if (userInfo && userInfo.isAdmin) {
      setIsAdmin(true);
    }
  }, []);

  const fetchVideos = async () => {
    try {
      const response = await fetch(`${API_URL}/api/videos`);
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error("Error fetching videos:", error);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar este video?")) return;

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    try {
      const response = await fetch(`${API_URL}/api/videos/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${userInfo.token}`,
        },
      });

      if (response.ok) {
        setVideos(videos.filter((v) => v._id !== id));
      } else {
        alert("Error al eliminar el video");
      }
    } catch (error) {
      console.error("Error deleting video:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.video) {
      alert("Por favor selecciona un video");
      return;
    }

    setIsLoading(true);
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("video", formData.video);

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
        setFormData({ title: "", description: "", video: null });
        fetchVideos();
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

  return (
    <div className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-text mb-2">Videos</h1>
            <p className="text-text-secondary">Galería de videos de la comunidad</p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-accent hover:bg-accent-hover text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Plus size={20} />
              Añadir Video
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <div key={video._id} className="bg-surface border border-border rounded-xl overflow-hidden group">
              <div className="aspect-video bg-black relative">
                <video
                  src={video.url && video.url.startsWith('http') ? video.url : `${API_URL}${video.url}`}
                  controls
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start gap-4">
                  <h3 className="text-lg font-bold text-text mb-1">{video.title}</h3>
                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(video._id)}
                      className="text-text-tertiary hover:text-red-500 transition-colors"
                      title="Eliminar video"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </div>
                <p className="text-text-secondary text-sm line-clamp-2">{video.description}</p>
              </div>
            </div>
          ))}
        </div>

        {videos.length === 0 && (
          <div className="text-center py-20">
            <p className="text-text-secondary text-lg">No hay videos disponibles todavía.</p>
          </div>
        )}

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-surface border border-border rounded-xl w-full max-w-lg p-6 relative animate-fade-in">
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-text-tertiary hover:text-text transition-colors"
              >
                <X size={24} />
              </button>
              
              <h2 className="text-2xl font-bold text-text mb-6">Añadir Nuevo Video</h2>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Título
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent"
                    placeholder="Título del video"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-1">
                    Descripción
                  </label>
                  <textarea
                    required
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full bg-bg border border-border rounded-lg px-4 py-2 text-text focus:outline-none focus:border-accent h-32 resize-none"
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
                      onChange={(e) => setFormData({ ...formData, video: e.target.files[0] })}
                      className="hidden"
                      id="video-upload"
                    />
                    <label
                      htmlFor="video-upload"
                      className="flex items-center justify-center w-full border-2 border-dashed border-border hover:border-accent rounded-lg p-8 cursor-pointer transition-colors group"
                    >
                      <div className="text-center">
                        {formData.video ? (
                          <p className="text-accent font-medium">{formData.video.name}</p>
                        ) : (
                          <>
                            <div className="w-12 h-12 rounded-full bg-bg flex items-center justify-center mx-auto mb-3 group-hover:bg-accent/10 transition-colors">
                              <Play className="w-6 h-6 text-text-tertiary group-hover:text-accent" />
                            </div>
                            <p className="text-text-secondary text-sm">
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
                    className="flex-1 px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
