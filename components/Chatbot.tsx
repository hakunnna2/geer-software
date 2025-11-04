
import React, { useState } from 'react';

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <button
        id="chatbot-toggle"
        aria-label="Ouvrir le chatbot GEER"
        onClick={toggleChatbot}
        className="fixed bottom-6 right-6 bg-teal-500 text-white p-4 rounded-full shadow-lg hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 z-50 transition-transform duration-300 hover:scale-110"
      >
        <i className="fas fa-comment-alt text-xl"></i>
      </button>

      {isOpen && (
        <div
          id="chatbot-modal"
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <div className="bg-white p-6 rounded-lg shadow-xl w-full max-w-lg flex flex-col animate-fade-in-up">
            <div className="flex justify-between items-center mb-4 pb-3 border-b">
              <h3 className="text-xl font-semibold text-gray-800">Chatbot GEER</h3>
              <button
                id="chatbot-close"
                onClick={toggleChatbot}
                aria-label="Fermer le chatbot"
                className="text-gray-500 hover:text-gray-800 transition-colors"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
            </div>
            
            <div id="chatbot-messages" className="h-64 overflow-y-auto mb-4 p-4 bg-gray-100 rounded-md" aria-live="polite">
                <div className="text-center text-gray-500 h-full flex flex-col justify-center items-center">
                    <i className="fas fa-robot text-3xl mb-2"></i>
                    <p>Posez-moi une question sur GEER!</p>
                </div>
            </div>

            <div className="flex mt-auto">
              <input
                id="chatbot-input"
                type="text"
                placeholder="Tapez votre question..."
                aria-label="Poser une question au chatbot GEER"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-md focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
              <button
                id="chatbot-send"
                aria-label="Envoyer la question"
                className="px-4 py-2 bg-teal-500 text-white rounded-r-md hover:bg-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
              >
                <i className="fas fa-paper-plane"></i>
              </button>
            </div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default Chatbot;
