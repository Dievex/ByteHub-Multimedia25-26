# Entrega 2 - ByteHub Multimedia

## 1. Introducción
Este documento detalla la arquitectura, estructura y contenidos desarrollados para la segunda entrega de la asignatura de Multimedia. El proyecto **ByteHub** es un portal web dedicado a la cultura del videojuego, noticias y contenido multimedia interactivo.

## 2. Arquitectura Técnica
El proyecto se ha construido utilizando una arquitectura **MERN Stack** moderna y escalable:

### Frontend
- **React + Vite**: Framework principal para una experiencia de usuario rápida y reactiva.
- **Tailwind CSS**: Framework de estilos para un diseño moderno, responsivo y con soporte para modo oscuro/claro.
- **React Router DOM**: Gestión del enrutamiento y navegación SPA (Single Page Application).
- **Librerías Clave**: 
  - `react-simple-maps`: Para la visualización interactiva del mapa.
  - `lucide-react`: Para la iconografía consistente.

### Backend
- **Node.js + Express**: Servidor RESTful API que gestiona las peticiones del cliente.
- **MongoDB + Mongoose**: Base de datos NoSQL para almacenar noticias, usuarios, juegos y metadatos multimedia.
- **JWT (JSON Web Tokens)**: Sistema de autenticación seguro para el panel de administración.
- **Multer**: Middleware para la gestión de subida de archivos.

### Servicios Externos
- **Cloudinary**: Servicio en la nube utilizado para el almacenamiento y optimización de recursos multimedia (imágenes, videos y audios de podcast), asegurando una carga rápida y eficiente.

## 3. Estructura de Navegación

### Barra de Navegación (Navbar)
Elemento persistente en la parte superior que incluye:
- **Logo y Marca**: Enlace directo al inicio.
- **Menú Principal**: 
  - Inicio
  - Noticias
  - Mapa
  - Multimedia (Nueva sección unificada)
  - Quiénes Somos
- **Herramientas**:
  - **Buscador**: Desplegable para filtrar noticias en tiempo real.
  - **Selector de Tema**: Interruptor para alternar entre Modo Claro y Modo Oscuro.
- **Área de Usuario**: Acceso al Login de administrador o botón de "Publicar" y "Salir" si ya se está autenticado.

### Pie de Página (Footer)
Incluye enlaces rápidos a las secciones principales y accesos directos a las redes sociales del proyecto (LinkedIn e Instagram).

## 4. Páginas y Contenidos

### 4.1. Página de Inicio (Home)
La landing page está diseñada para captar la atención del usuario con cuatro secciones clave:
1.  **Hero Section**: Bienvenida con un diseño visual impactante y llamada a la acción.
2.  **Teaser del Mapa**: Una vista previa visual del mapa interactivo que invita a explorar el origen de los videojuegos.
3.  **Últimas Noticias**: Un grid con las noticias más recientes para mantener al usuario actualizado.
4.  **Sección Multimedia**: Un bloque visual nuevo que destaca los contenidos de video y podcast disponibles.

### 4.2. Noticias
- **Listado**: Muestra todas las noticias disponibles con imágenes destacadas, títulos y extractos. Incluye funcionalidad de búsqueda.
- **Detalle de Noticia**: Vista completa del artículo con contenido rico en texto e imágenes.
- **Gestión**: Los administradores pueden crear, editar y eliminar noticias.

### 4.3. Mapa Interactivo
Una de las funcionalidades core del proyecto.
- **Visualización**: Un mapa del mundo interactivo (SVG).
- **Interacción**: Al hacer clic en un país, se despliega un panel lateral (modal) que muestra el videojuego más representativo desarrollado en esa región.
- **Contenido**: Información detallada del juego, desarrollador, fecha de lanzamiento y carátula.
- **Edición**: Los administradores pueden modificar los datos asociados a cada país directamente desde la interfaz.

### 4.4. Multimedia (Videos y Podcasts)
Sección unificada que agrupa el contenido audiovisual:
- **Pestañas**: Navegación fluida entre "Videos" y "Podcasts".
- **Videos**: Galería de videos subidos a la plataforma con reproductor integrado.
- **Podcasts**: Lista de episodios con reproductor de audio y carátulas personalizadas.
- **Funcionalidad**: Soporte para reproducción directa y gestión de contenidos (subida/borrado) para administradores.

### 4.5. Quiénes Somos
Página corporativa que presenta al equipo de desarrollo:
- Fotos de los integrantes.
- Biografías cortas.
- Enlaces a perfiles profesionales.

### 4.6. Panel de Administración (Upload/Edit)
Área restringida accesible solo para usuarios autenticados (Admin):
- Formularios para redactar nuevas noticias.
- Herramientas para subir archivos de video y audio.
- Gestión de los juegos del mapa interactivo.

## 5. Estado del Proyecto
El proyecto cuenta con todas las funcionalidades principales implementadas y operativas:
- [x] Base de datos conectada y funcional.
- [x] Autenticación de administradores.
- [x] Carga de archivos a la nube (Cloudinary).
- [x] Diseño responsivo y tema oscuro/claro.
- [x] Navegación completa entre todas las secciones.
