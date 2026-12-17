import { HashRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import Background from './component/Background'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import BackToTop from './component/BackToTop'
import ScrollToTop from './component/ScrollToTop'
import Home from './pages/Home'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import ServiceDetail from './pages/ServiceDetail'
import Legal from './pages/Legal'
import NotFound from './pages/NotFound'

// HashRouter works on GitHub Pages without server-side route rewrites.
export default function App() {
    return (
        <HashRouter>
            <ScrollToTop />
            <Background />
            <main className="relative text-white min-h-screen flex flex-col">
                <Navbar />
                <div className="flex-1">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/services/:slug" element={<ServiceDetail />} />
                        <Route path="/privacy" element={<Legal type="privacy" />} />
                        <Route path="/terms" element={<Legal type="terms" />} />
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </div>
                <Footer />
                <BackToTop />
            </main>
        </HashRouter>
    )
}
