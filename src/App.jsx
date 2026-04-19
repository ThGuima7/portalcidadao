import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import Dados from './pages/Dados';
import Configuracoes from './pages/Configuracoes';


function NotFound() {
  return (
    <div className="page" style={{ textAlign: 'center', paddingTop: 120 }}>
      <div style={{ fontSize: 48, marginBottom: 16 }}>🏛</div>
      <h1 className="page-title" style={{ textAlign: 'center' }}>Página não encontrada</h1>
      <p className="page-sub" style={{ textAlign: 'center' }}>
        A rota acessada não existe neste portal.
      </p>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dados" element={<Dados />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
