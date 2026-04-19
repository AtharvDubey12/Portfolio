import React, { useState, useEffect } from 'react';

const CYCLE_WORDS = ["Dubey.", "Developer.", "Debugger.", "Documenter.", "Dreamer."];

export default function WordCycler() {
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const intervalId = setInterval(() => {
      // 1. Fade out the current word
      setIsVisible(false);

      // 2. Wait for the fade out to finish, then change the word and fade back in
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % CYCLE_WORDS.length);
        setIsVisible(true);
      }, 300); // 300ms matches the duration in the Tailwind class below

    }, 2800); // Cycle every 2.8 seconds

    return () => clearInterval(intervalId);
  }, []);

  return (
    // The min-w-[5ch] or similar prevents the layout from jumping left/right
    // when transitioning from a long word ("Documenter.") to a short word ("Doer.")
    // Adjust the min-w value based on your actual font size at different breakpoints.
    <span className="inline-block min-w-[300px] md:min-w-[400px]">
      <span
        className={`inline-block transition-all text-4xl md:text-7xl duration-300 ease-in-out ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {CYCLE_WORDS[index]}
      </span>
    </span>
  );
}