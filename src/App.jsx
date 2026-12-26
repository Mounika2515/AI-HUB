import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SubmitModal from './components/SubmitModal';

import Home from './pages/Home';
import ToolsDirectory from './pages/ToolsDirectory';
import ToolDetail from './pages/ToolDetail';
import Categories from './pages/Categories';
import CompareTools from './pages/CompareTools';
import Favorites from './pages/Favorites';

export default function App() {
  const [submitModalOpen, setSubmitModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-[#09090f] text-slate-100 selection:bg-violet-500/30 selection:text-violet-200">
      <Navbar onOpenSubmit={() => setSubmitModalOpen(true)} />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home onOpenSubmit={() => setSubmitModalOpen(true)} />} />
          <Route path="/tools" element={<ToolsDirectory />} />
          <Route path="/tool/:id" element={<ToolDetail />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/compare" element={<CompareTools />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </main>

      <Footer />

      <SubmitModal
        isOpen={submitModalOpen}
        onClose={() => setSubmitModalOpen(false)}
        onSubmitted={() => {}}
      />
    </div>
  );
}
