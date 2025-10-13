import React, { useState } from "react";
import Image from "next/image";

const PrecisionCare = () => {
  const [selectedPopulation, setSelectedPopulation] = useState("[Select Population]");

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
      <div className="flex flex-col md:flex-row md:items-start lg:items-start justify-center lg:ml-32 mb-16">
  {/* First Image with labels */}
  <div className="relative lg:w-[700px] lg:h-[600px]">
    <Image
      src="/life/Gif002.gif"
      alt="Graph 1"
      width={700}
      height={480}
      className="rounded-lg"
    />

    {/* Labels on top of GIF */}
    <span className="absolute top-[15%] left-[73%] transform -translate-x-1/2 text-black font-bold">
      Neurodegeneration
    </span>
    <span className="absolute top-[56%] left-[85%]  text-black font-bold">
      Diabetes
    </span>
    <span className="absolute top-[100%] left-[60%] text-black font-bold">
      Heart Attack
    </span>
    <span className="absolute top-[80%] left-[12%] text-black font-bold">
      Cancer
    </span>
    <span className="absolute top-[30%] left-[7%] text-black font-bold">
      Respiratory<br/> Conditions
    </span>
  </div>

  {/* Second Image */}
  <div className="flex justify-center w-full md:w-auto mt-4 md:mt-0">
    <Image
      src="/life/marking.png"
      alt="Graph 2"
      width={200}
      height={150}
      className="rounded-lg"
    />
  </div>
</div>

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
        </div>

        {/* Image section */}
        <div className="md:w-1/2 flex justify-center">
          <Image
            src="/life/dna.gif"
            alt="Precision Care Illustration"
            width={300}
            height={250}
            className="rounded-[20px]"
          />
        </div>
      </div>
    </div>
  );
};

export default PrecisionCare;
