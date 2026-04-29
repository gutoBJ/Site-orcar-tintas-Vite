import { BrowserRouter, Routes, Route } from "react-router-dom"

import Header from "./components/Header"

import Home from "./pages/Home"
import Empresa from "./pages/Empresa"
import Portfolio from "./pages/Portfolio"
import Downloads from "./pages/Downloads"
import Contato from "./pages/Contato"
import Orcamento from "./pages/Orcamento"

import Footer from "./components/Footer"
import Formulario from "./pages/Formulario"

function App() {
  return (
    <BrowserRouter basename="/Site-orcar-tintas-Vite">

      <div className="min-h-screen flex flex-col">

        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/empresa" element={<Empresa />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/downloads" element={<Downloads />} />
            <Route path="/formulario" element={<Formulario />} />
            <Route path="/contato" element={<Contato />} />
            <Route path="/orcamento" element={<Orcamento />} />
          </Routes>
        </main>

        <Footer />
      </div>

    </BrowserRouter>
  )
}

export default App
