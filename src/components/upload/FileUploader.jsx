import { useState, useEffect } from "react";
import { Upload, X, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { API_URL } from "../../config";

export function FileUploader() {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    category: "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");
    if (!userInfo || !userInfo.isAdmin) navigate("/login");
  }, [navigate]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") setDragActive(true);
    else if (e.type === "dragleave") setDragActive(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files?.[0]) setFile(e.dataTransfer.files[0]);
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files?.[0]) setFile(e.target.files[0]);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (
      !file ||
      !formData.title ||
      !formData.excerpt ||
      !formData.content ||
      !formData.category
    ) {
      alert("Por favor completa todos los campos y sube una imagen");
      return;
    }

    setUploading(true);
    const data = new FormData();
    data.append("image", file);
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    try {
      const response = await fetch(`${API_URL}/api/news`, {
        method: "POST",
        headers: { Authorization: `Bearer ${userInfo.token}` },
        body: data,
      });

      if (response.ok) {
        alert("Noticia publicada correctamente!");
        setFile(null);
        setFormData({ title: "", excerpt: "", content: "", category: "" });
        navigate("/news");
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Error al publicar noticia");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error de conexión");
    } finally {
      setUploading(false);
    }
  };

  const inputCls =
    "w-full px-3 py-2.5 text-sm bg-bg border border-border rounded-md text-text placeholder-text-tertiary focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent/40 transition-colors";

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <h1 className="text-2xl font-semibold text-text mb-1">
        Publicar Nueva Noticia
      </h1>
      <p className="text-sm text-text-tertiary mb-8">
        Crea contenido para la comunidad ByteHub
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Drop zone */}
        <div
          className={`relative border border-dashed rounded-lg flex flex-col items-center justify-center text-center transition-colors min-h-80 ${
            dragActive
              ? "border-accent bg-accent-subtle"
              : "border-border hover:border-text-tertiary bg-surface"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <input
            type="file"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            accept="image/*"
            onChange={handleChange}
          />

          {file ? (
            <div className="p-4 flex flex-col items-center w-full">
              <img
                src={URL.createObjectURL(file)}
                alt="Preview"
                className="max-h-52 rounded-lg object-contain mb-3"
              />
              <div className="flex items-center gap-2 bg-elevated px-3 py-1.5 rounded-md">
                <span className="text-xs text-text-secondary truncate max-w-40">
                  {file.name}
                </span>
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setFile(null);
                  }}
                  className="text-text-tertiary hover:text-red-400 bg-transparent border-none cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 pointer-events-none p-6">
              <div className="w-10 h-10 rounded-lg bg-elevated flex items-center justify-center">
                <Upload
                  className="h-5 w-5 text-text-tertiary"
                  strokeWidth={2}
                />
              </div>
              <div>
                <p className="text-sm font-medium text-text">
                  Imagen de portada
                </p>
                <p className="text-xs text-text-tertiary mt-0.5">
                  Arrastra o haz clic para seleccionar
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Form */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label
                htmlFor="title"
                className="block text-sm font-medium text-text-secondary mb-1.5"
              >
                Título
              </label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className={inputCls}
                placeholder="Título de la noticia"
              />
            </div>

            <div>
              <label
                htmlFor="category"
                className="block text-sm font-medium text-text-secondary mb-1.5"
              >
                Categoría
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                required
                className={inputCls}
              >
                <option value="">Selecciona categoría</option>
                <option value="Tecnología">Tecnología</option>
                <option value="eSports">eSports</option>
                <option value="Indie">Indie</option>
                <option value="Reseñas">Reseñas</option>
                <option value="Lanzamientos">Lanzamientos</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="excerpt"
                className="block text-sm font-medium text-text-secondary mb-1.5"
              >
                Extracto
              </label>
              <textarea
                id="excerpt"
                name="excerpt"
                rows={2}
                value={formData.excerpt}
                onChange={handleInputChange}
                required
                className={inputCls}
                placeholder="Resumen breve..."
              />
            </div>

            <div>
              <label
                htmlFor="content"
                className="block text-sm font-medium text-text-secondary mb-1.5"
              >
                Contenido
              </label>
              <textarea
                id="content"
                name="content"
                rows={8}
                value={formData.content}
                onChange={handleInputChange}
                required
                className={inputCls}
                placeholder="Contenido completo (admite Markdown)..."
              />
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer border-none"
            >
              {uploading ? (
                "Publicando..."
              ) : (
                <>
                  <Plus className="h-4 w-4" strokeWidth={2} />
                  Publicar Noticia
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
