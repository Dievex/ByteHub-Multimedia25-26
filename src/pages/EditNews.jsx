import { useState, useEffect } from 'react'
import { Upload, X, Image as ImageIcon, Save, ArrowLeft } from 'lucide-react'
import { useNavigate, useParams, Link } from 'react-router-dom'

export function EditNews() {
  const { id } = useParams()
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState(null)
  const [currentImage, setCurrentImage] = useState('')
  const [uploading, setUploading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: ''
  })
  
  const navigate = useNavigate()

  useEffect(() => {
    const userInfo = JSON.parse(localStorage.getItem('userInfo') || 'null')
    if (!userInfo || !userInfo.isAdmin) {
      navigate('/login')
    }

    // Fetch existing data
    fetch(`http://localhost:3000/api/news/${id}`)
      .then(res => {
          if(!res.ok) throw new Error("Error fetching news")
          return res.json()
      })
      .then(data => {
          setFormData({
              title: data.title,
              excerpt: data.excerpt,
              content: data.content,
              category: data.category
          })
          setCurrentImage(data.image)
      })
      .catch(err => {
          console.error(err)
          alert("Error al cargar la noticia")
          navigate('/news')
      })

  }, [navigate, id])

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    
    if (!formData.title || !formData.excerpt || !formData.content || !formData.category) {
      alert('Por favor completa todos los campos obligatorios')
      return
    }

    setUploading(true)
    const data = new FormData()
    if (file) {
        data.append('image', file)
    }
    data.append('title', formData.title)
    data.append('excerpt', formData.excerpt)
    data.append('content', formData.content)
    data.append('category', formData.category)

    const userInfo = JSON.parse(localStorage.getItem('userInfo'))

    try {
      const response = await fetch(`http://localhost:3000/api/news/${id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${userInfo.token}`,
        },
        body: data,
      })
      
      if (response.ok) {
        alert('Noticia actualizada correctamente!')
        navigate(`/news/${id}`)
      } else {
        const errorData = await response.json()
        alert(errorData.message || 'Error al actualizar noticia')
      }
    } catch (error) {
      console.error('Error:', error)
      alert('Error de conexión')
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-bytehub-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to={`/news/${id}`} className="inline-flex items-center text-bytehub-green hover:text-white mb-6 transition-colors">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Cancelar y volver
            </Link>

            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white">Editar Noticia</h2>
                <p className="mt-2 text-gray-400">Modifica el contenido de la noticia</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* File Upload Area */}
                <div 
                className={`relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-all min-h-[400px] ${
                    dragActive 
                    ? "border-bytehub-green bg-bytehub-green/10" 
                    : "border-gray-700 hover:border-bytehub-green/50 hover:bg-gray-800/50"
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
                    <div className="relative w-full h-full flex flex-col items-center justify-center">
                    <img 
                        src={URL.createObjectURL(file)} 
                        alt="Preview" 
                        className="max-h-64 rounded-lg object-contain mb-4"
                    />
                    <div className="flex items-center gap-2 bg-gray-900 px-4 py-2 rounded-lg">
                        <ImageIcon className="h-5 w-5 text-bytehub-green" />
                        <span className="text-sm text-white truncate max-w-[200px]">{file.name}</span>
                        <button 
                        onClick={(e) => {
                            e.preventDefault()
                            e.stopPropagation()
                            setFile(null)
                        }}
                        className="ml-2 text-red-400 hover:text-red-300"
                        >
                        <X className="h-4 w-4" />
                        </button>
                    </div>
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center space-y-4 pointer-events-none w-full">
                        {currentImage && (
                            <img src={currentImage} alt="Current" className="max-h-48 rounded-lg object-contain mb-4 opacity-50" />
                        )}
                        <div className="p-4 bg-gray-800 rounded-full">
                            <Upload className="h-10 w-10 text-bytehub-green" />
                        </div>
                        <div>
                            <p className="text-xl font-medium text-white">
                            Cambiar imagen de portada
                            </p>
                            <p className="text-sm text-gray-400 mt-1">
                            Arrastra o haz clic para seleccionar (Opcional)
                            </p>
                        </div>
                    </div>
                )}
                </div>

                {/* News Form */}
                <div className="bg-bytehub-gray p-8 rounded-xl border border-gray-800">
                <form onSubmit={handleUpdate} className="space-y-6">
                    <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-300">
                        Título de la Noticia
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleInputChange}
                        required
                        className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-bytehub-green focus:border-bytehub-green sm:text-sm"
                    />
                    </div>

                    <div>
                    <label htmlFor="category" className="block text-sm font-medium text-gray-300">
                        Categoría
                    </label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleInputChange}
                        required
                        className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-bytehub-green focus:border-bytehub-green sm:text-sm"
                    >
                        <option value="">Selecciona una categoría</option>
                        <option value="Tecnología">Tecnología</option>
                        <option value="eSports">eSports</option>
                        <option value="Indie">Indie</option>
                        <option value="Reseñas">Reseñas</option>
                        <option value="Lanzamientos">Lanzamientos</option>
                    </select>
                    </div>

                    <div>
                    <label htmlFor="excerpt" className="block text-sm font-medium text-gray-300">
                        Extracto / Resumen
                    </label>
                    <textarea
                        id="excerpt"
                        name="excerpt"
                        rows={2}
                        value={formData.excerpt}
                        onChange={handleInputChange}
                        required
                        className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-bytehub-green focus:border-bytehub-green sm:text-sm"
                    />
                    </div>

                    <div>
                    <label htmlFor="content" className="block text-sm font-medium text-gray-300">
                        Contenido Completo
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        rows={10}
                        value={formData.content}
                        onChange={handleInputChange}
                        required
                        className="mt-1 block w-full bg-gray-900 border border-gray-700 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-bytehub-green focus:border-bytehub-green sm:text-sm"
                    />
                    </div>

                    <button
                    type="submit"
                    disabled={uploading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-black bg-bytehub-green hover:bg-bytehub-accent focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-bytehub-green disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                    {uploading ? (
                        'Guardando...'
                    ) : (
                        <span className="flex items-center gap-2">
                        <Save className="h-5 w-5" />
                        Guardar Cambios
                        </span>
                    )}
                    </button>
                </form>
                </div>
            </div>
        </div>
    </div>
  )
}
