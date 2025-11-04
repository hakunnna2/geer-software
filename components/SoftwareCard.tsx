
import React from 'react';
import type { Software } from '../types';

interface SoftwareCardProps {
  software: Software;
  index: number;
}

const SoftwareCard: React.FC<SoftwareCardProps> = ({ software, index }) => {
  return (
    <div
      className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl hover:scale-[1.03] transition-all duration-300 flex flex-col"
    >
      <h3 className="text-xl font-semibold text-gray-800 mb-3 border-l-4 border-teal-500 pl-4">
        {software.name}
      </h3>
      <p className="text-gray-600 text-sm mb-4 flex-grow">
        {software.description}
      </p>
      <a
        href={software.downloadUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto self-start inline-block bg-teal-500 text-white font-semibold px-4 py-2 rounded-md hover:bg-teal-600 focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors duration-300"
        aria-label={`Télécharger ${software.name}`}
      >
        <i className="fas fa-download mr-2"></i>
        Télécharger
      </a>
    </div>
  );
};

export default SoftwareCard;
