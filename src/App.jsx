import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Navbar from './components/Navbar';
import Testimonials from './pages/Testimonials';

function App() {
    return (
        <div className="min-h-screen bg-gray-50 font-sans">
            <Navbar />
            <div className="container mx-auto px-4">
                
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/Contact" element={<Contact />} />  
                    <Route path="/testimonials" element={<Testimonials />} />
                    <Route path="*" element={<div className="text-center mt-20 text-2xl">404 - Halaman Tidak Ditemukan</div>} />
                </Routes>
            </div>
        </div>
    );
}

export default App;