import express from 'express';
import cors from 'cors';
import multer from 'multer';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v2 as cloudinary } from 'cloudinary';
import connectDB from '../server/config/db.js';
import News from '../server/models/News.js';
import Media from '../server/models/Media.js';
import User from '../server/models/User.js';
import { protect, admin } from '../server/middleware/authMiddleware.js';

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = multer.memoryStorage();
const upload = multer({ storage });

const seedData = async () => {
  try {
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('123456', salt);
      await User.create({
        username: 'admin',
        password: hashedPassword,
        isAdmin: true
      });
    }

    const count = await News.countDocuments();
    if (count === 0) {
      const initialData = [
        {
          title: 'El futuro del Ray Tracing en consolas',
          excerpt: 'Analizamos las nuevas tecnologías que cambiarán la iluminación en los videojuegos.',
          content: 'El Ray Tracing ha llegado para quedarse. Con la nueva generación de consolas...',
          category: 'Tecnología',
          date: '12 Feb 2026',
          image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=800'
        },
        {
          title: 'Campeonato Mundial de Valorant',
          excerpt: 'Los mejores equipos se enfrentan en una final épica este fin de semana.',
          content: 'Todo está listo para la gran final. Los equipos han entrenado duro...',
          category: 'eSports',
          date: '10 Feb 2026',
          image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800'
        },
        {
          title: 'Indie Gems: Tesoros ocultos de Febrero',
          excerpt: 'Descubre los juegos independientes que están dando de que hablar.',
          content: 'Este mes nos trae joyas ocultas que no te puedes perder...',
          category: 'Indie',
          date: '08 Feb 2026',
          image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?auto=format&fit=crop&q=80&w=800'
        }
      ];
      await News.insertMany(initialData);
    }
  } catch (error) {
    console.error('Error seeding data:', error);
  }
};

seedData();

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    const user = await User.findOne({ username });
    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        username: user.username,
        isAdmin: user.isAdmin,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ message: 'Usuario o contraseña inválidos' });
    }
  } catch {
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

app.get('/api/news', async (req, res) => {
  try {
    const news = await News.find().sort({ createdAt: -1 });
    res.json(news);
  } catch {
    res.status(500).json({ error: 'Error reading news' });
  }
});

app.get('/api/news/:id', async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (news) res.json(news);
    else res.status(404).json({ message: 'Noticia no encontrada' });
  } catch {
    res.status(500).json({ message: 'Error al obtener la noticia' });
  }
});

app.post('/api/news', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { title, excerpt, content, category } = req.body;
    if (!req.file) return res.status(400).json({ message: 'La imagen es obligatoria' });

    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: 'bytehub/news' },
        (error, uploaded) => (error ? reject(error) : resolve(uploaded))
      );
      stream.end(req.file.buffer);
    });

    const news = new News({
      title,
      excerpt,
      content,
      category,
      date: new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'short', year: 'numeric' }),
      image: result.secure_url
    });

    const createdNews = await news.save();
    res.status(201).json(createdNews);
  } catch (error) {
    console.error('Error creating news:', error);
    res.status(500).json({ message: 'Error al crear la noticia' });
  }
});

app.delete('/api/news/:id', protect, admin, async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: 'Noticia no encontrada' });

    if (news.image && news.image.includes('res.cloudinary.com')) {
      const afterUpload = news.image.split('/upload/')[1] || '';
      const segs = afterUpload.split('/');
      if (segs[0]?.startsWith('v')) segs.shift();
      const last = segs.pop() || '';
      const base = last.replace(/\.[^/.]+$/, '');
      const publicId = [...segs, base].join('/');
      if (publicId) {
        try {
          await cloudinary.uploader.destroy(publicId);
        } catch {}
      }
    }

    await News.deleteOne({ _id: req.params.id });
    res.json({ message: 'Noticia eliminada correctamente' });
  } catch (error) {
    console.error('Error deleting news:', error);
    res.status(500).json({ message: 'Error al eliminar la noticia' });
  }
});

app.put('/api/news/:id', protect, admin, upload.single('image'), async (req, res) => {
  try {
    const { title, excerpt, content, category } = req.body;
    const news = await News.findById(req.params.id);
    if (!news) return res.status(404).json({ message: 'Noticia no encontrada' });

    news.title = title || news.title;
    news.excerpt = excerpt || news.excerpt;
    news.content = content || news.content;
    news.category = category || news.category;

    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'bytehub/news' },
          (error, uploaded) => (error ? reject(error) : resolve(uploaded))
        );
        stream.end(req.file.buffer);
      });
      news.image = result.secure_url;
    }

    const updatedNews = await news.save();
    res.json(updatedNews);
  } catch (error) {
    console.error('Error updating news:', error);
    res.status(500).json({ message: 'Error al actualizar la noticia' });
  }
});

app.post('/api/upload', protect, admin, upload.array('files'), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) return res.status(400).json({ message: 'No files uploaded' });

    const uploads = await Promise.all(
      req.files.map(
        (f) =>
          new Promise((resolve, reject) => {
            const stream = cloudinary.uploader.upload_stream(
              { folder: 'bytehub/media' },
              (error, uploaded) => (error ? reject(error) : resolve(uploaded))
            );
            stream.end(f.buffer);
          })
      )
    );

    const mediaFiles = uploads.map((u, i) => ({
      filename: req.files[i].originalname,
      path: u.secure_url,
      originalName: req.files[i].originalname,
      size: req.files[i].size,
      mimetype: req.files[i].mimetype
    }));

    const savedMedia = await Media.insertMany(mediaFiles);
    res.json({ message: 'Files uploaded successfully', files: savedMedia });
  } catch (error) {
    console.error('Upload error:', error);
    res.status(500).json({ message: 'Error uploading files' });
  }
});

export default (req, res) => app(req, res);
