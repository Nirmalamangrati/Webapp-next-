"use client";
import React, { useState } from "react";

const QuoteBox = () => {
  const quotes = [
    "Believe in yourself!",
    "Every moment is a fresh beginning.",
    "Push harder than yesterday if you want a different tomorrow.",
    "Dream big and dare to fail.",
    "The best time for new beginnings is now.",
  ];

  const [quote, setQuote] = useState(quotes[0]);

  const generateQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-purple-400 to-blue-500 text-white">
      <h1 className="text-3xl font-bold mb-6">🌟 Quote Generator</h1>
      <p className="text-xl mb-4 italic">{quote}</p>
      <button
        onClick={generateQuote}
        className="bg-white text-purple-600 px-5 py-2 rounded-lg shadow-md hover:bg-purple-100 transition-all"
      >
        New Quote
      </button>
    </div>
  );
};

export default QuoteBox;
