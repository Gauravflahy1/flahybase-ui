import React, { useState } from "react";
import Image from "next/image";

const PrecisionCare = () => {
<<<<<<< HEAD
  const [selectedPopulation, setSelectedPopulation] = useState("Diabetes");

  // Map of percentages for each condition
  const likelihoodMap = {
    Diabetes: "~11%",
    Cancer: "~1.90%",
    Cardiovascular: "~7.0%",
    "Alzheimer's": "~0.43%",
    "Chronic obstructive pulmonary disease": "~0.0303%",
  };
=======
  const [selectedPopulation, setSelectedPopulation] = useState("[Select Population]");
>>>>>>> dev

  function handlePopulationChange(event) {
    setSelectedPopulation(event.target.value);
  }

  return (
    <div className="bg-[url('/life/bg_care.png')] bg-cover bg-center min-h-screen py-16 px-6 font-sans">
      {/* Heading */}
      <h1 className="text-[36px] font-bold text-center mb-4">
        Precision Care as per Your Susceptibility
      </h1>

      {/* Paragraph */}
      <p className="text-center max-w-[800px] mx-auto text-lg text-gray-700 mb-12">
        We all have certain predispositions — you can know your disposition to
        prevalent conditions and manage any susceptibility to prevent onset and
        enhance longevity.
      </p>

      {/* Two images side by side */}
<<<<<<< HEAD
      <div className="flex flex-col md:flex-row md:items-start lg:items-start justify-center lg:ml-40 mb-16">
        {/* First Image with labels */}
        <div className="relative lg:w-[900px] lg:h-[900px]">
          <Image
            src="/life/gif.gif"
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
=======
      <div className="flex flex-col md:flex-row md:items-start lg:items-start justify-center lg:ml-32 mb-16">
        <Image
          src="/life/Gif002.gif"
          alt="Graph 1"
          width={700}
          height={480}
          className="rounded-lg "
        />
        <div className="flex justify-center w-full md:w-auto mt-4 md:mt-0 ">
          <Image
            src="/life/marking.png"
>>>>>>> dev
            alt="Graph 2"
            width={200}
            height={150}
            className="rounded-lg"
          />
        </div>
      </div>

<<<<<<< HEAD
      {/* Desktop White Box */}
      <div className="hidden h-[300px] md:flex bg-white rounded-[25px] shadow-[0_4px_20px_rgba(0,0,0,0.1)] max-w-[950px] mx-auto flex-col md:flex-row items-center justify-between p-10">
        {/* Text section */}
        <div className="w-full md:w-1/2 px-8 sm:px-6 md:pl-0 mb-6 md:mb-0">
          <p className="text-base sm:text-lg lg:text-xl text-black mb-2 text-center md:text-left">
            Typical Likelihood
          </p>

          {/* Flex container for "For" + dropdown */}
          <div className="flex justify-center md:justify-start items-center gap-2">
            <div className="font-bold text-lg sm:text-xl lg:text-2xl text-blue-400 sm:ml-24 lg:ml-0">
              For
            </div>

            <select
              value={selectedPopulation}
              onChange={handlePopulationChange}
              className="text-base font-bold sm:text-xl lg:text-2xl rounded py-1 bg-transparent border-none focus:outline-none text-blue-400 appearance-none cursor-pointer"
            >
              <option value="Diabetes" className="lg:text-lg">
                Diabetes
              </option>
              <option value="Cardiovascular" className="lg:text-lg">
                Cardiovascular Disease
              </option>
              <option value="Cancer" className="lg:text-lg">Cancer</option>
              <option value="Alzheimer's" className="lg:text-lg">
                {`Alzheimer's`}
              </option>
              <option value="Chronic obstructive pulmonary disease" className="lg:text-lg">
                Chronic Obstructive Pulmonary Disease
              </option>
            </select>
          </div>

          {/* Likelihood text */}
          <p className="text-base sm:text-lg lg:text-xl text-black mt-2 text-center md:text-left">
            In
          </p>
          <div className="text-lg sm:text-xl lg:text-2xl text-blue-400 font-bold mt-1 text-center md:text-left">
            The South Asian Population: {likelihoodMap[selectedPopulation]}
          </div>
=======
      {/* White content box */}
      <div className="bg-white rounded-[25px] shadow-[0_4px_20px_rgba(0,0,0,0.1)] max-w-[900px] mx-auto flex flex-col md:flex-row items-center justify-between p-10">
        {/* Text section */}
        <div className="md:w-1/2 text-center md:text-left pl-8 mb-6 md:mb-0">
          <p className="text-xl text-black">Your Likelihood</p>
          <h1 className="lg:text-3xl text-blue-400 mb-4 font-bold">For Diabetes: 18%</h1>
          <p className="lg:text-xl text-black">Typical Likelihood</p>

          {/* Dropdown for Selected Population without arrow */}
          <h1 className=" font-bold lg:text-3xl text-blue-400 flex items-center gap-2">
            For{" "}
            <select
              value={selectedPopulation}
              onChange={handlePopulationChange}
              className="lg:text-3xl rounded  py-1 appearance-none"
            >
              <option disabled className="lg:text-lg">[Select Population]</option>
              <option className="lg:text-lg">Option 1</option>
              <option className="lg:text-lg">Option 2</option>
              <option className="lg:text-lg">Option 3</option>
              <option className="lg:text-lg">Option 4</option>
              <option className="lg:text-lg">Option 5</option>
            </select>
            
          </h1>
>>>>>>> dev
        </div>

        {/* Image section */}
        <div className="md:w-1/2 flex justify-center">
          <Image
<<<<<<< HEAD
            src="/life/dna.gif"
            alt="Precision Care Illustration"
            width={350}
=======
            src="/life/dna.png"
            alt="Precision Care Illustration"
            width={450}
>>>>>>> dev
            height={300}
            className="rounded-[20px]"
          />
        </div>
      </div>
<<<<<<< HEAD

      {/* Mobile White Box */}
      <div className="flex md:hidden bg-white rounded-[25px] shadow-[0_4px_20px_rgba(0,0,0,0.1)] max-w-[350px] mx-auto flex-col items-center justify-between p-6 gap-4">
        <p className="text-xl text-black text-center">Typical Likelihood</p>

        <div className="flex justify-center items-center gap-2 flex-wrap px-2">
          <div className="font-bold text-xl text-blue-400 ml-0 md:ml-72">For</div>

          <div className="flex-1 min-w-[200px] max-w-full">
            <select
              value={selectedPopulation}
              onChange={handlePopulationChange}
              className="w-full text-base font-bold rounded text-xl py-1 bg-transparent border-none focus:outline-none text-blue-400 appearance-none cursor-pointer truncate"
            >
              <option value="Diabetes">Diabetes</option>
              <option value="Cardiovascular">Cardiovascular Disease</option>
              <option value="Cancer">Cancer</option>
              <option value="Alzheimer's">{`Alzheimer's`}</option>
              <option value="Chronic obstructive pulmonary disease">
                Chronic Obstructive Pulmonary Disease
              </option>
            </select>
          </div>
        </div>


        <p className="text-xl text-black text-center">In</p>
        <div className="text-xl text-blue-400 font-bold text-center">
          The South Asian Population: {likelihoodMap[selectedPopulation]}
        </div>

        <Image
          src="/life/dna.gif"
          alt="Precision Care Illustration"
          width={250}
          height={250}
          className="rounded-[20px]"
        />
      </div>
=======
>>>>>>> dev
    </div>
  );
};

export default PrecisionCare;
