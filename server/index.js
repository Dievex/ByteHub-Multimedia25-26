import express from "express";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import connectDB from "./config/db.js";
import News from "./models/News.js";
import Media from "./models/Media.js";
import User from "./models/User.js";
import Game from "./models/Game.js";
import Video from "./models/Video.js";
import Podcast from "./models/Podcast.js";
import { protect, admin } from "./middleware/authMiddleware.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Connect to MongoDB
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Ensure uploads directory exists
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB limit
});

// Seed Admin User and Data
const seedData = async () => {
  try {
    // Seed Admin
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash("123456", salt);

      await User.create({
        username: "admin",
        password: hashedPassword,
        isAdmin: true,
      });
      console.log("Usuario Admin creado: admin / 123456");
    }

    // Seed News
    const count = await News.countDocuments();
    if (count === 0) {
      const initialData = [
        {
          title: "El futuro del Ray Tracing en consolas",
          excerpt:
            "Analizamos las nuevas tecnologías que cambiarán la iluminación en los videojuegos.",
          content:
            "El Ray Tracing ha llegado para quedarse. Con la nueva generación de consolas...",
          category: "Tecnología",
          date: "12 Feb 2026",
          image:
            "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800",
        },
        {
          title: "Campeonato Mundial de Valorant",
          excerpt:
            "Los mejores equipos se enfrentan en una final épica este fin de semana.",
          content:
            "Todo está listo para la gran final. Los equipos han entrenado duro...",
          category: "eSports",
          date: "10 Feb 2026",
          image:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800",
        },
        {
          title: "Indie Gems: Tesoros ocultos de Febrero",
          excerpt:
            "Descubre los juegos independientes que están dando de que hablar.",
          content: "Este mes nos trae joyas ocultas que no te puedes perder...",
          category: "Indie",
          date: "08 Feb 2026",
          image:
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800",
        },
      ];
      await News.insertMany(initialData);
      console.log("Datos iniciales de noticias insertados en MongoDB");
    }
  } catch (error) {
    console.error("Error seeding data:", error);
  }
};

// Seed data on startup
seedData();

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// Routes

// Login Route
app.post("/api/login", async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await User.findOne({ username });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        isAdmin: user.isAdmin,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: "Usuario o contraseña inválidos" });
    }
  } catch {
    res.status(500).json({ message: "Error en el servidor" });
  }
});

// Get all news
app.get("/api/news", async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json(news);
  } catch {
    res.status(500).json({ error: "Error reading news" });
  }
});

// Get single news by ID
app.get("/api/news/:id", async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (news) {
      res.json(news);
    } else {
      res.status(404).json({ message: "Noticia no encontrada" });
    }
  } catch {
    res.status(500).json({ message: "Error al obtener la noticia" });
  }
});

// Create News Endpoint (Protected: Admin only)
app.post(
  "/api/news",
  protect,
  admin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, excerpt, content, category } = req.body;

      if (!req.file) {
        return res.status(400).json({ message: "La imagen es obligatoria" });
      }

      const imagePath = `/uploads/${req.file.filename}`;

      const news = new News({
        title,
        excerpt,
        content,
        category,
        date:
          req.body.date ||
          new Date().toLocaleDateString("es-ES", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          }),
        image: imagePath,
      });

      const createdNews = await news.save();
      res.status(201).json(createdNews);
    } catch (error) {
      console.error("Error creating news:", error);
      res.status(500).json({ message: "Error al crear la noticia" });
    }
  },
);

// Delete News Endpoint (Protected: Admin only)
app.delete("/api/news/:id", protect, admin, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);

    if (!news) {
      return res.status(404).json({ message: "Noticia no encontrada" });
    }

    // Delete image file if it exists and is local
    if (news.image && news.image.includes("/uploads/")) {
      const filename = news.image.split("/uploads/")[1];
      const filePath = path.join(__dirname, "uploads", filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await News.deleteOne({ _id: req.params.id });
    res.json({ message: "Noticia eliminada correctamente" });
  } catch (error) {
    console.error("Error deleting news:", error);
    res.status(500).json({ message: "Error al eliminar la noticia" });
  }
});

// Update News Endpoint (Protected: Admin only)
app.put(
  "/api/news/:id",
  protect,
  admin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, excerpt, content, category } = req.body;
      const news = await News.findById(req.params.id);

      if (!news) {
        return res.status(404).json({ message: "Noticia no encontrada" });
      }

      news.title = title || news.title;
      news.excerpt = excerpt || news.excerpt;
      news.content = content || news.content;
      news.category = category || news.category;

      if (req.file) {
        // Delete old image if exists
        if (news.image && news.image.includes("/uploads/")) {
          const filename = news.image.split("/uploads/")[1];
          const filePath = path.join(__dirname, "uploads", filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        }
        // Set new image
        news.image = `/uploads/${req.file.filename}`;
      }

      const updatedNews = await news.save();
      res.json(updatedNews);
    } catch (error) {
      console.error("Error updating news:", error);
      res.status(500).json({ message: "Error al actualizar la noticia" });
    }
  },
);

// Upload files (Protected: Admin only)
app.post(
  "/api/upload",
  protect,
  admin,
  upload.array("files"),
  async (req, res) => {
    try {
      if (!req.files || req.files.length === 0) {
        return res.status(400).json({ message: "No files uploaded" });
      }

      const mediaFiles = req.files.map((file) => ({
        filename: file.filename,
        path: `/uploads/${file.filename}`,
        originalName: file.originalname,
        size: file.size,
        mimetype: file.mimetype,
      }));

      // Save metadata to MongoDB
      const savedMedia = await Media.insertMany(mediaFiles);

      console.log("Uploaded and saved files:", savedMedia);

      res.json({ message: "Files uploaded successfully", files: savedMedia });
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ message: "Error uploading files" });
    }
  },
);

// --- Game Routes ---

// Get all games
app.get("/api/games", async (req, res) => {
  try {
    const games = await Game.find().sort({ title: 1 });
    res.json(games);
  } catch {
    res.status(500).json({ message: "Error fetching games" });
  }
});

// Create Game (Protected: Admin only)
app.post(
  "/api/games",
  protect,
  admin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, country, description, developer, releaseDate } = req.body;

      let imagePath = "";
      if (req.file) {
        imagePath = `/uploads/${req.file.filename}`;
      } else if (req.body.image) {
        // Allow image URL if not uploading file
        imagePath = req.body.image;
      } else {
        // return res.status(400).json({ message: 'La imagen es obligatoria' });
        imagePath =
          "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iNDAwIiB2aWV3Qm94PSIwIDAgMjQgMzIiIGZpbGw9IiMxYTFhMWEiPjxyZWN0IHdpZHRoPSIyNCIgaGVpZ2h0PSIzMiIgZmlsbD0iIzFhMWExYSIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAsIDQpIj48cGF0aCBkPSJNMiAxMmMwLTQgMy03IDctN2g2YzQgMCA3IDMgNyA3IDAgMi41LTEuNSA0LjUtMy41IDUuNWwtMS41LjVWMTdjMCAxLjUtMS41IDMtMyAzSDljLTEuNSAwLTMtMS41LTMtM3YtMWwtMS41LS41QzMuNSAxNSAyLjUgMTMuNSAyIDEyeiIgc3Ryb2tlPSIjNTI1MjUyIiBzdHJva2Utd2lkdGg9IjEuNSIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik02IDExaDQiIHN0cm9rZT0iIzUyNTI1MiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPjxwYXRoIGQ9Ik04IDl2NCIgc3Ryb2tlPSIjNTI1MjUyIiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIi8+PGNpcmNsZSBjeD0iMTUiIGN5PSIxMiIgcj0iMS41IiBmaWxsPSIjNTI1MjUyIi8+PGNpcmNsZSBjeD0iMTgiIGN5PSIxMCIgcj0iMS41IiBmaWxsPSIjNTI1MjUyIi8+PHBhdGggZD0iTTEyIDV2MyIgc3Ryb2tlPSIjNTI1MjUyIiBzdHJva2Utd2lkdGg9IjEuNSIvPjwvZz48L3N2Zz4=";
      }

      const game = new Game({
        title,
        country,
        description,
        developer,
        releaseDate,
        image: imagePath,
      });

      const createdGame = await game.save();
      res.status(201).json(createdGame);
    } catch (error) {
      console.error("Error creating game:", error);
      res.status(500).json({ message: "Error al crear el videojuego" });
    }
  },
);

// Delete Game (Protected: Admin only)
app.delete("/api/games/:id", protect, admin, async (req, res) => {
  try {
    const game = await Game.findById(req.params.id);

    if (!game) {
      return res.status(404).json({ message: "Videojuego no encontrado" });
    }

    // Delete image file if it exists and is local
    if (game.image && game.image.includes("/uploads/")) {
      const filename = game.image.split("/uploads/")[1];
      const filePath = path.join(__dirname, "uploads", filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Game.deleteOne({ _id: req.params.id });
    res.json({ message: "Videojuego eliminado correctamente" });
  } catch (error) {
    console.error("Error deleting game:", error);
    res.status(500).json({ message: "Error al eliminar el videojuego" });
  }
});

// Update Game (Protected: Admin only)
app.put(
  "/api/games/:id",
  protect,
  admin,
  upload.single("image"),
  async (req, res) => {
    try {
      const { title, country, description, developer, releaseDate } = req.body;
      const game = await Game.findById(req.params.id);

      if (!game) {
        return res.status(404).json({ message: "Videojuego no encontrado" });
      }

      game.title = title || game.title;
      game.country = country || game.country;
      game.description = description || game.description;
      game.developer = developer || game.developer;
      game.releaseDate = releaseDate || game.releaseDate;

      if (req.file) {
        // Delete old image if exists and is local
        if (game.image && game.image.includes("/uploads/")) {
          const filename = game.image.split("/uploads/")[1];
          const filePath = path.join(__dirname, "uploads", filename);
          if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
          }
        }
        // Set new image
        game.image = `/uploads/${req.file.filename}`;
      }

      const updatedGame = await game.save();
      res.json(updatedGame);
    } catch (error) {
      console.error("Error updating game:", error);
      res.status(500).json({ message: "Error al actualizar el videojuego" });
    }
  },
);

// --- Video Routes ---

// Get all videos
app.get("/api/videos", async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch {
    res.status(500).json({ message: "Error fetching videos" });
  }
});

// Create Video (Protected: Admin only)
app.post(
  "/api/videos",
  protect,
  admin,
  upload.single("video"),
  async (req, res) => {
    try {
      const { title, description } = req.body;

      let videoUrl = "";

      if (req.file) {
        videoUrl = `/uploads/${req.file.filename}`;
      } else if (req.body.url) {
        videoUrl = req.body.url;
      } else {
        return res
          .status(400)
          .json({ message: "El video es obligatorio (archivo o URL)" });
      }

      const video = new Video({
        title,
        description,
        url: videoUrl,
      });

      const createdVideo = await video.save();
      res.status(201).json(createdVideo);
    } catch (error) {
      console.error("Error creating video:", error);
      res.status(500).json({ message: "Error al crear el video" });
    }
  },
);

// Delete Video (Protected: Admin only)
app.delete("/api/videos/:id", protect, admin, async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Video no encontrado" });
    }

    // Delete video file if it exists and is local
    if (video.url && video.url.includes("/uploads/")) {
      const filename = video.url.split("/uploads/")[1];
      const filePath = path.join(__dirname, "uploads", filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Video.deleteOne({ _id: req.params.id });
    res.json({ message: "Video eliminado correctamente" });
  } catch (error) {
    console.error("Error deleting video:", error);
    res.status(500).json({ message: "Error al eliminar el video" });
  }
});

// --- Podcast Routes ---

// Get all podcasts
app.get("/api/podcasts", async (req, res) => {
  try {
    const podcasts = await Podcast.find().sort({ createdAt: -1 });
    res.json(podcasts);
  } catch {
    res.status(500).json({ message: "Error fetching podcasts" });
  }
});

// Create Podcast (Protected: Admin only)
app.post(
  "/api/podcasts",
  protect,
  admin,
  upload.fields([
    { name: "audio", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { title, description } = req.body;

      let audioUrl = "";
      let imageUrl = "";

      if (req.files && req.files.audio) {
        audioUrl = `/uploads/${req.files.audio[0].filename}`;
      } else if (req.body.audioUrl) {
        audioUrl = req.body.audioUrl;
      } else {
        return res
          .status(400)
          .json({ message: "El audio es obligatorio (archivo o URL)" });
      }

      if (req.files && req.files.image) {
        imageUrl = `/uploads/${req.files.image[0].filename}`;
      } else if (req.body.imageUrl) {
        imageUrl = req.body.imageUrl;
      }

      const podcast = new Podcast({
        title,
        description,
        audioUrl,
        imageUrl,
      });

      const createdPodcast = await podcast.save();
      res.status(201).json(createdPodcast);
    } catch (error) {
      console.error("Error creating podcast:", error);
      res.status(500).json({ message: "Error al crear el podcast" });
    }
  },
);

// Delete Podcast (Protected: Admin only)
app.delete("/api/podcasts/:id", protect, admin, async (req, res) => {
  try {
    const podcast = await Podcast.findById(req.params.id);

    if (!podcast) {
      return res.status(404).json({ message: "Podcast no encontrado" });
    }

    // Delete audio file if it exists and is local
    if (podcast.audioUrl && podcast.audioUrl.includes("/uploads/")) {
      const filename = podcast.audioUrl.split("/uploads/")[1];
      const filePath = path.join(__dirname, "uploads", filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    // Delete image file if it exists and is local
    if (podcast.imageUrl && podcast.imageUrl.includes("/uploads/")) {
      const filename = podcast.imageUrl.split("/uploads/")[1];
      const filePath = path.join(__dirname, "uploads", filename);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    await Podcast.deleteOne({ _id: req.params.id });
    res.json({ message: "Podcast eliminado correctamente" });
  } catch (error) {
    console.error("Error deleting podcast:", error);
    res.status(500).json({ message: "Error al eliminar el podcast" });
  }
});

// ─── Game Recommendation (RAWG.io) ───────────────────────────────────────────

app.get('/api/games/recommend', async (req, res) => {
  const RAWG_KEY = process.env.RAWG_API_KEY;
  if (!RAWG_KEY) {
    return res.status(503).json({ message: 'RAWG API no configurada. Añade RAWG_API_KEY a .env' });
  }

  const { genres, tags, platforms, ordering = '-rating', dates } = req.query;

  const buildRawgUrl = (includeTagsParam, includePlatformParam) => {
    const params = new URLSearchParams({
      key: RAWG_KEY,
      page_size: '10',
      ordering,
      exclude_additions: 'true',
    });
    if (genres) params.set('genres', genres);
    if (includeTagsParam && tags) params.set('tags', tags);
    if (includePlatformParam && platforms) params.set('platforms', platforms);
    if (dates) params.set('dates', dates);
    return `https://api.rawg.io/api/games?${params}`;
  };

  const mapGame = (g) => ({
    id: g.id,
    name: g.name,
    slug: g.slug,
    background_image: g.background_image,
    genres: g.genres ?? [],
    metacritic: g.metacritic,
    released: g.released,
    playtime: g.playtime,
    rating: g.rating,
    ratings_count: g.ratings_count,
  });

  try {
    // Intento 1: géneros + tags + plataforma
    let response = await fetch(buildRawgUrl(true, true));
    if (!response.ok) throw new Error(`RAWG error ${response.status}`);
    let data = await response.json();

    // Intento 2: sin tags
    if ((data.results?.length ?? 0) < 4) {
      const r2 = await fetch(buildRawgUrl(false, true));
      if (r2.ok) {
        const d2 = await r2.json();
        if ((d2.results?.length ?? 0) > (data.results?.length ?? 0)) data = d2;
      }
    }

    // Intento 3: sin plataforma
    if ((data.results?.length ?? 0) < 4) {
      const r3 = await fetch(buildRawgUrl(false, false));
      if (r3.ok) {
        const d3 = await r3.json();
        if ((d3.results?.length ?? 0) > (data.results?.length ?? 0)) data = d3;
      }
    }

    const results = (data.results ?? []).map(mapGame);
    res.json(results);
  } catch (error) {
    console.error('RAWG fetch error:', error);
    res.status(502).json({ message: 'Error al contactar con RAWG.io' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
