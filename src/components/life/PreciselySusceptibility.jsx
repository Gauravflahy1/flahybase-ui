import React, { useState, useRef } from "react";

const PreciselySusceptibility = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const handleToggle = () => {
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="bg-[#d8f1e8] py-12 px-4 md:px-8 font-sans lg:h-[700px]">
      <div className="flex flex-col md:flex-row items-center justify-center gap-10 max-w-[1200px] mx-auto">
        
        {/* Left Text Section */}
<<<<<<< HEAD
        <div className="text-center md:text-left md:w-1/2 px-[15px] md:px-20 text-black">
=======
        <div className="text-center md:text-left md:w-1/2 px-32 md:px-20 text-black">
>>>>>>> dev
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 lg:text-4xl leading-tight lg:px-24">
            Flahy AI For Precisely Your Managing Susceptibility
          </h2>

          <p className=" lg:px-24 text-base sm:text-lg md:text-xl text-[#444] leading-relaxed max-w-md mx-auto md:mx-0">
            FlahyAI is your personal healthAI for wellness and longevity.
          </p>
        </div>

        {/* Right Video Box */}
        <div
          className="w-full max-w-[350px] md:w-[350px] h-[600px] rounded-[25px] overflow-hidden shadow-lg relative cursor-pointer"
          onClick={handleToggle} // Toggle play/pause on click
        >
          <video
            ref={videoRef}
            src="/videos/Post1.mp4"
            className="w-full h-full object-cover"
          />

          {/* Play Button Overlay */}
          {!isPlaying && (
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
              {/* Custom Play SVG */}
              <svg
                className="h-16 w-16 text-white"
                style={{
                  width: "4rem",
                  height: "4rem",
                  verticalAlign: "middle",
                  fill: "currentColor",
                  overflow: "hidden",
                }}
                viewBox="0 0 1024 1024"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M510.6 64.9C263.4 64.9 63 265.3 63 512.5S263.4 960 510.6 960s447.6-200.4 447.6-447.6S757.7 64.9 510.6 64.9z m174.9 464.3L374.9 708.6c-12.9 7.4-29-1.9-29-16.7V333.1c0-14.9 16.1-24.2 29-16.7l310.6 179.3c12.9 7.5 12.9 26.1 0 33.5z" />
              </svg>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default PreciselySusceptibility;
