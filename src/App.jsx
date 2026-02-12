import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Home } from './pages/Home'
import { News } from './pages/News'
import { NewsDetail } from './pages/NewsDetail'
import { UploadPage } from './pages/Upload'
import { Login } from './pages/Login'
import { EditNews } from './pages/EditNews'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-bytehub-dark text-white font-sans selection:bg-bytehub-green selection:text-black flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/news/edit/:id" element={<EditNews />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
