import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

const quotes = [
  "“I sold my books in minutes!”",
  "“Met my carpool buddy here!”",
  "“Even found my lost charger 😭”",
  "“This is NIT's unofficial marketplace!”",
  "“No spam. Just students. Love it.”",
  "“My roommate found me through this site 🫶”",
];

const randomWords = [
  "Charger", "Notes", "Phone", "Shoes", "Cab", "Friend", "Roommate", "Cycle", "Headphones"
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");

  // Typewriter effect
  useEffect(() => {
    let currentText = quotes[index];
    let i = 0;

    const interval = setInterval(() => {
      setDisplayedText(currentText.slice(0, i));
      i++;
      if (i > currentText.length) {
        clearInterval(interval);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % quotes.length);
        }, 2000);
      }
    }, 80);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <section className="relative min-h-[70vh] bg-black text-white flex flex-col items-center justify-center px-4 overflow-hidden">
      <h2 className="text-4xl font-bold mb-8 z-10">
        Live Student Reactions 🧠💬
      </h2>

      {/* Typewriter */}
      <motion.p
        className="text-xl md:text-2xl text-center font-mono z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        key={index}
      >
        {displayedText}
        <span className="animate-pulse">|</span>
      </motion.p>

      {/* Background Wall */}
      <div className="absolute inset-0 grid grid-cols-3 md:grid-cols-6 gap-2 opacity-10 blur-sm pointer-events-none">
        {Array.from({ length: 60 }).map((_, i) => (
          <div
            key={i}
            className="text-xs text-white text-center font-bold uppercase"
          >
            {randomWords[Math.floor(Math.random() * randomWords.length)]}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
