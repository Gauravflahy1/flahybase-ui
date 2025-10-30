"use client";
import React, { useState, useRef } from "react";

const GeneticsAi = () => {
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
    <div className="bg-[#fff] lg:py-[55px] py-[30px]">
      <div className="container mx-auto px-4">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0 px-4 font-bold text-center mb-10">
          Your Personal AI, Powered By Your Genetics
        </h2>

        <div className="flex lg:flex-row flex-col-reverse items-center justify-center md:mt-12 mt-6 px-4 gap-0 max-w-[900px] mx-auto">
          {/* Left Text Box */}
          <div className="mt-2 bg-[#FFFADEB2]  py-4 px-4 lg:py-12 lg:px-8 lg:rounded-tl-[25px] lg:rounded-bl-[25px] border border-[#80808033] lg:w-[60%] w-full flex items-center justify-center shadow-sm">
          <p className="text-xs md:text-base lg:text-lg font-normal text-black leading-[1.5] text-center">
              Your genetics can shape your disposition toward conditions that cause
              distress and influence how your body responds to daily habits. Flahy’s
              Health AI agent translates these insights into practical lifestyle
              changes, providing clear, personalized recommendations on sleep routines,
              nutrition, stress management, and daily practices. Rooted in your unique
              biology, these suggestions will support and strengthen your mental
              wellbeing.
            </p>
          </div>

          {/* Right Video Section (click to play/pause) */}
          <div
            className="lg:w-[40%] w-full h-[600px] flex justify-center relative cursor-pointer"
            onClick={handleToggle}
          >
            <video
              ref={videoRef}
              src="/clarity/Post_compressed.mp4"
               poster="/videos/clip-poster2.jpg"
              className="block lg:w-full w-[90%] rounded-[25px] object-cover shadow-none"
            />

            {/* Play Button Overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center ">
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
    </div>
  );
};

export default GeneticsAi;
