import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";


import Menu from "./components/Menu.jsx";
import Footer from "./components/Footer.jsx";


import App from "./App.jsx";
import Geoprocessamento from "./pages/Geoprocessamento.jsx";
import Turismo from "./pages/Turismo.jsx";
import Frontend from "./pages/Frontend.jsx";
import Backend from "./pages/Backend.jsx";
import Gee from "./pages/Gee.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      
      <Menu />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/geoprocessamento" element={<Geoprocessamento />} />
          <Route path="/turismo" element={<Turismo />} />
          <Route path="/front-end" element={<Frontend />} />
          <Route path="/back-end" element={<Backend />} />
          <Route path="/gee" element={<Gee />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  </StrictMode>
);
