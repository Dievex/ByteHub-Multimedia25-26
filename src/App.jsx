import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { ScrollToTop } from "./components/ScrollToTop";
import { Home } from "./pages/Home";
import { News } from "./pages/News";
import { NewsDetail } from "./pages/NewsDetail";
import { About } from "./pages/About";
import { UploadPage } from "./pages/Upload";
import { Login } from "./pages/Login";
import { EditNews } from "./pages/EditNews";
import { WorldMap } from "./pages/WorldMap";
import { Multimedia } from "./pages/Multimedia";
import { Quiz } from "./pages/Quiz";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-bg text-text font-sans flex flex-col">
        <ScrollToTop />
        <Navbar />
        {/* pt-16 (64px) = compensación del navbar pill fixed.
            Páginas con hero imagen añaden -mt-16 para que la imagen empiece bajo el cristal */}
        <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<News />} />
            <Route path="/news/:id" element={<NewsDetail />} />
            <Route path="/news/edit/:id" element={<EditNews />} />
            <Route path="/map" element={<WorldMap />} />
            <Route path="/multimedia" element={<Multimedia />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/about" element={<About />} />
            <Route path="/quiz" element={<Quiz />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
