
import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import SoftwareCard from './components/SoftwareCard';
import Chatbot from './components/Chatbot';
import Footer from './components/Footer';
import { softwareData } from './constants';
import type { Software } from './types';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSoftware = useMemo(() => {
    if (!searchTerm.trim()) {
      return softwareData;
    }
    return softwareData.filter(software =>
      software.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      software.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      <Navbar />
      <main className="flex-grow container mx-auto px-4 py-12 pt-24">
        <header className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800">
            Logiciels pour GEER
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Votre répertoire de logiciels essentiels pour l'ingénierie énergétique.
          </p>
        </header>
        
        <div className="sticky top-[60px] bg-gray-50/80 backdrop-blur-sm py-4 z-30 mb-8">
          <div className="relative max-w-lg mx-auto">
            <input
              id="software-search"
              type="text"
              placeholder="Rechercher un logiciel..."
              aria-label="Rechercher un logiciel par nom"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-5 pr-12 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-teal-500 focus:border-transparent transition duration-300 shadow-sm"
            />
            <i className="fas fa-search absolute right-5 top-1/2 -translate-y-1/2 text-gray-400"></i>
          </div>
        </div>

        {filteredSoftware.length > 0 ? (
          <section id="software-list" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredSoftware.map((software: Software, index: number) => (
              <SoftwareCard key={index} software={software} index={index} />
            ))}
          </section>
        ) : (
          <div id="no-results" className="text-center text-gray-600 mt-12">
            <i className="fas fa-box-open text-4xl mb-4 text-gray-400"></i>
            <p className="text-xl">Aucun logiciel trouvé.</p>
            <p>Essayez de modifier votre recherche.</p>
          </div>
        )}
      </main>
      <Chatbot />
      <Footer />
    </div>
  );
};

export default App;
