import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import IndexPage from './pages/index';
import InvestierenPage from './pages/investieren';
import ProjektePage from './pages/projekte';
import WebinarPage from './pages/webinar';
import UeberUnsPage from './pages/ueber-uns';
import BlogPage from './pages/blog';
import KontaktPage from './pages/kontakt';

function App() {
  return (
    <HelmetProvider>
      <Router>
        <Routes>
          <Route path="/" element={<IndexPage />} />
          <Route path="/investieren" element={<InvestierenPage />} />
          <Route path="/projekte" element={<ProjektePage />} />
          <Route path="/webinar" element={<WebinarPage />} />
          <Route path="/ueber-uns" element={<UeberUnsPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/kontakt" element={<KontaktPage />} />
        </Routes>
      </Router>
    </HelmetProvider>
  );
}

export default App;

