import React, { useState,useEffect } from "react";
import Image from "next/image";

const PrecisionCare = () => {

  // Map of percentages for each condition
  const likelihoodMap = {
    Diabetes: "~11%",
    Cancer: "~1.90%",
    "Cardiovascular Disease": "~7.0%",
    "Alzheimer's": "~0.43%",
    "Chronic Obstructive Pulmonary Disease": "~0.034%",
  };

 const [open, setOpen] = useState(false);

  const [selectedPopulation, setSelectedPopulation] = useState("");


  function handlePopulationChange(event) {
    setSelectedPopulation(event.target.value);
  }

  useEffect(() => {
  const handleClickOutside = (e) => {
    if (!e.target.closest(".relative")) {
      setOpen(false);
    }
  };
  document.addEventListener("click", handleClickOutside);
  return () => document.removeEventListener("click", handleClickOutside);
}, []);

  return (
    <div className="bg-[url('/life/bg_care.webp')] bg-cover bg-center min-h-screen py-16 px-6 font-sans">
      {/* Heading */}
      <h1 className="text-[24px] md:text-[36px] font-bold text-center mb-4">
        Know Where to Begin & Focus On for a Healthier, Longer Life
      </h1>

      {/* Paragraph */}
      <p className="text-center max-w-[800px] mx-auto text-lg text-gray-700 mb-12">
        By revealing your unique susceptibilities, FlahyLife shows you where your body needs attention most - and what next. Your personal AI then helps you take smart, preventive steps — from nutrition to lifestyle and exercise routine.
 
      </p>

      {/* Two images side by side */}

      <div className="flex flex-col md:flex-row md:items-start lg:items-start justify-center lg:ml-40 mb-16">
        {/* First Image with labels */}
        <div className="relative lg:w-[900px] lg:h-[900px]">
          <Image
            src="/life/new1.gif"
            alt="Graph 1"
            width={900}
            height={900}
            className="rounded-lg"
          />

          
        </div>

        {/* Second Image */}
        <div className="flex justify-center w-full md:w-auto mt-4 md:mt-0">
          <Image
            src="/life/marking.svg"

            alt="Graph 2"
            width={200}
            height={150}
            className="rounded-lg"
          />
        </div>
      </div>


      {/* Desktop White Box */}
      <div className="hidden h-[300px] md:flex bg-white rounded-[25px] shadow-[0_4px_20px_rgba(0,0,0,0.1)] max-w-[1000px] mx-auto flex-row items-center justify-between p-10">
        {/* Text section */}
        <div className="w-full md:w-1/2 px-8 sm:px-6 md:pl-0 mb-6 md:mb-0">
          <p className="text-base sm:text-lg lg:text-xl text-black mb-2 text-center md:text-left">
            Typical Susceptibility
          </p>

          {/* Flex container for "For" + dropdown */}
          <div className="flex justify-center md:justify-start items-center gap-2">
            <div className=" text-lg sm:text-xl lg:text-xl text-blue-400 sm:ml-24 lg:ml-0">
              For
            </div>

            <div className="relative inline-block text-blue-400 text-lg sm:text-xl lg:text-xl">
              <div
                className="flex items-center gap-1 cursor-pointer  border-none whitespace-nowrap"
                onClick={() => setOpen(!open)}
              >
                {selectedPopulation || "Select Condition"}
                {/* Soft, small arrow */}
                <span className="ml-1 inline-block w-6 h-4">
                  <svg viewBox="0 0 20 12" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 2 L10 10 L18 2" fill="#3B82F6" stroke="#3B82F6" strokeWidth="1" strokeLinejoin="round" />
                  </svg>
                </span>

              </div>


              {open && (
                <div className="absolute bg-white border rounded mt-1 w-max z-10">
                  <div onClick={() => { setSelectedPopulation("Diabetes"); setOpen(false); }} className="px-2 py-1 cursor-pointer hover:bg-gray-100 font-semibold">Diabetes</div>
                  <div onClick={() => { setSelectedPopulation("Cardiovascular Disease"); setOpen(false); }} className="px-2 py-1 cursor-pointer hover:bg-gray-100 font-semibold">Cardiovascular Disease</div>
                  <div onClick={() => { setSelectedPopulation("Cancer"); setOpen(false); }} className="px-2 py-1 cursor-pointer hover:bg-gray-100 font-semibold">Cancer</div>
                  <div onClick={() => { setSelectedPopulation("Alzheimer's"); setOpen(false); }} className="px-2 py-1 cursor-pointer hover:bg-gray-100 font-semibold">Alzheimer&apos;s</div>
                  <div onClick={() => { setSelectedPopulation("Chronic Obstructive Pulmonary Disease"); setOpen(false); }} className="px-2 py-1 cursor-pointer hover:bg-gray-100 font-semibold">Chronic Obstructive Pulmonary Disease</div>
                </div>
              )}
            </div>
          </div>

          {/* Likelihood text */}
          <p className="text-base sm:text-lg lg:text-xl text-black mt-2 text-center md:text-left">
            In
          </p>
          <div className="text-lg sm:text-xl lg:text-xl text-blue-400 mt-1 text-center md:text-left">
            The South Asian Population: {likelihoodMap[selectedPopulation]}
          </div>

        </div>

        {/* Image section */}
        <div className="md:w-1/2 flex justify-center">
          <Image

            src="/life/dna.gif"
            alt="Precision Care Illustration"
            width={350}

            height={300}
            className="rounded-[20px]"
          />
        </div>
      </div>


      {/* Mobile White Box */}
<div className="flex flex-col md:hidden bg-white rounded-[25px] shadow-[0_4px_20px_rgba(0,0,0,0.1)] max-w-[350px] mx-auto items-center pt-6 px-6 relative text-center">

  <p className="text-xl text-black mb-2">Typical Susceptibility</p>

  {/* For + dropdown */}
  <div className="flex flex-col items-center w-full mb-2">
  <div className="flex items-center gap-2">

    <div className=" text-xl text-blue-400">
      For
    </div>

    <div className="relative inline-block text-blue-400 text-xl">
      <div
        className="flex items-center gap-1 cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        {selectedPopulation || "Select Condition"}
        <span className="ml-1 inline-block w-6 h-4">
          <svg viewBox="0 0 20 12" xmlns="http://www.w3.org/2000/svg">
            <path d="M2 2 L10 10 L18 2" fill="#3B82F6" stroke="#3B82F6" strokeWidth="1" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      {open && (
        <div className="absolute bg-white border rounded mt-1 z-20 max-w-[520px] p-1 left-1/2 -translate-x-1/2 text-center">
          {[
            "Diabetes",
            "Cardiovascular Disease",
            "Cancer",
            "Alzheimer's",
            "Chronic Obstructive Pulmonary Disease"
          ].map(item => (
            <div
              key={item}
              onClick={() => {
                setSelectedPopulation(item);
                setOpen(false);
              }}
              className="py-1 cursor-pointer hover:bg-gray-100 font-semibold break-words"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </div>

  </div>
</div>


  <p className="text-xl text-black mb-2">In</p>
  <div className="text-xl text-blue-400 ">
    The South Asian Population: {likelihoodMap[selectedPopulation]}
  </div>

  <Image
    src="/life/dna_crop.gif"
    alt="Precision Care Illustration"
    width={300}
    height={300}
    className="rounded-[20px]"
  />
</div>


    </div>
  );
};

export default PrecisionCare;
