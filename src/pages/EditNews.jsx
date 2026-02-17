import { useState, useEffect } from "react";
import { Upload, X, Save, ArrowLeft } from "lucide-react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { API_URL } from "../config";

export function EditNews() {
  const { id } = useParams();
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [currentImage, setCurrentImage] = useState("");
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

    fetch(`${API_URL}/api/news/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Error fetching news");
        return res.json();
      })
      .then((data) => {
        setFormData({
          title: data.title,
          excerpt: data.excerpt,
          content: data.content,
          category: data.category,
        });
        setCurrentImage(data.image);
      })
      .catch((err) => {
        console.error(err);
        alert("Error al cargar la noticia");
        navigate("/news");
      });
  }, [navigate, id]);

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

  const handleUpdate = async (e) => {
    e.preventDefault();
    if (
      !formData.title ||
      !formData.excerpt ||
      !formData.content ||
      !formData.category
    ) {
      alert("Por favor completa todos los campos obligatorios");
      return;
    }

    setUploading(true);
    const data = new FormData();
    if (file) data.append("image", file);
    Object.entries(formData).forEach(([k, v]) => data.append(k, v));

    const userInfo = JSON.parse(localStorage.getItem("userInfo"));

    try {
      const response = await fetch(`${API_URL}/api/news/${id}`, {
        method: "PUT",
        headers: { Authorization: `Bearer ${userInfo.token}` },
        body: data,
      });

      if (response.ok) {
        alert("Noticia actualizada correctamente!");
        navigate(`/news/${id}`);
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Error al actualizar noticia");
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
      <Link
        to={`/news/${id}`}
        className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-text no-underline transition-colors mb-6"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2} />
        Cancelar
      </Link>

      <h1 className="text-2xl font-semibold text-text mb-1">Editar Noticia</h1>
      <p className="text-sm text-text-tertiary mb-8">
        Modifica el contenido de la noticia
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
            <div className="flex flex-col items-center gap-3 pointer-events-none p-6 w-full">
              {currentImage && (
                <img
                  src={
                    currentImage?.startsWith("http://localhost") ||
                    currentImage?.includes("/uploads/")
                      ? "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800"
                      : currentImage
                  }
                  alt="Current"
                  className="max-h-36 rounded-lg object-contain opacity-40 mb-2"
                />
              )}
              <div className="w-10 h-10 rounded-lg bg-elevated flex items-center justify-center">
                <Upload
                  className="h-5 w-5 text-text-tertiary"
                  strokeWidth={2}
                />
              </div>
              <div>
                <p className="text-sm font-medium text-text">Cambiar portada</p>
                <p className="text-xs text-text-tertiary mt-0.5">
                  Opcional — arrastra o haz clic
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Form */}
        <div className="bg-surface border border-border rounded-xl p-5">
          <form onSubmit={handleUpdate} className="space-y-4">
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
              />
            </div>

            <button
              type="submit"
              disabled={uploading}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-md disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer border-none"
            >
              {uploading ? (
                "Guardando..."
              ) : (
                <>
                  <Save className="h-4 w-4" strokeWidth={2} />
                  Guardar Cambios
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
