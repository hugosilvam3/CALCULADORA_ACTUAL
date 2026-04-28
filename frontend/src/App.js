import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "./components/ui/sonner";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Maestrias from "./pages/Maestrias";
import DetalleMaestria from "./pages/DetalleMaestria";
import Financiamiento from "./pages/Financiamiento";
import Inscripcion from "./pages/Inscripcion";
import Contacto from "./pages/Contacto";

function App() {
    return (
        <div className="App min-h-screen bg-slate-50/50">
            <BrowserRouter>
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/maestrias" element={<Maestrias />} />
                        <Route path="/maestria/:id" element={<DetalleMaestria />} />
                        <Route path="/financiamiento" element={<Financiamiento />} />
                        <Route path="/inscripcion" element={<Inscripcion />} />
                        <Route path="/contacto" element={<Contacto />} />
                    </Routes>
                </main>
                <Footer />
                <Toaster position="top-right" richColors />
            </BrowserRouter>
        </div>
    );
}

export default App;
