import React, { useState } from 'react';

const ConditionalToggleApp = () => {
  // Boolean state to track visibility
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="min-h-screen bg-[#FF1F2E] flex flex-col items-center justify-center text-white p-4">
      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6 text-center">
        Conditional Rendering Example
      </h1>

      {/* Toggle Button */}
      <button
        onClick={() => setIsVisible(!isVisible)}
        className="bg-gray-100 text-black px-4 py-1 rounded text-sm mb-6 hover:bg-white transition-all border border-gray-400"
      >
        {isVisible ? 'Hide Content' : 'Show Content'}
      </button>

      {/* Conditional Content */}
      {isVisible && (
        <div className="border border-gray-600 p-4 rounded bg-[#2c313c] animate-in fade-in duration-300">
          <p className="text-sm font-light">
            This content is displayed conditionally.
          </p>
        </div>
      )}
    </div>
  );
};

export default ConditionalToggleApp;