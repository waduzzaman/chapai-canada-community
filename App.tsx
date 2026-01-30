import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ChapaiNawabganj from './pages/ChapaiNawabganj';
import Canada from './pages/Canada';
import Community from './pages/Community';
import Events from './pages/Events';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

function App() {
  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chapai-nawabganj" element={<ChapaiNawabganj />} />
            <Route path="/canada" element={<Canada />} />
            <Route path="/community" element={<Community />} />
            <Route path="/events" element={<Events />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
}

export default App;