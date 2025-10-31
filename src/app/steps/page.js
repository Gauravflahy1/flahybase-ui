// app/sample-kit/page.js
import React from "react";
import Image from "next/image";

const steps = [
  {
    step: "Step 1",
    img: "/1.png",
    text: "Avoid eating, drinking, or chewing for at least 45 to 60 minutes before saliva collection.",
  },
  {
    step: "Step 2",
    img: "/2.png",
    text: "Massage both cheeks in a circular motion for 15 to 30 seconds to stimulate saliva flow.",
  },
  {
    step: "Step 3",
    img: "/3.png",
    text: "Gently spit saliva into the collection tube containing the stabiliser with the help of the funnel till the total volume reaches up to the fill level.",
  },
  {
    step: "Step 4",
    img: "/4.png",
    text: "Ensure that the level of saliva inside the tube is near the fill level mark.",
  },
  {
    step: "Step 5",
    img: "/5.png",
    text: "Remove the funnel and tightly recap the collection tube and thoroughly mix the contents of the tube by inverting the tube.",
  },
  {
    step: "Step 6",
    img: "/6.png",
    text: "Put the tube back in the packet, and place it back in the kit. Discard the funnel.",
  },
  {
    step: "Step 7",
    img: "/7.png",
    text: "Log in to your Flahy account to schedule your kit pickup at a convenient date and time.",
  },
];

const SampleKitPage = () => {
  return (
    <div className="px-8 py-16 font-sans bg-gray-50 min-h-screen sm:bg-[url('/clarity/bg-report.webp')] relative">
      <h1 className="text-4xl font-bold text-center mb-16 text-gray-800">
        Instructions for Using the Flahy Sample Collection Kit
      </h1>

      <div className="flex flex-col space-y-20 relative">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col md:flex-row items-center gap-8 relative"
          >
            {/* Left Side: Step Number (vertically centered) */}
            <div className="md:w-1/4 w-full flex justify-center md:items-center">
              <h2 className="text-4xl md:text-4xl font-semibold text-gray-800 text-center md:text-right">
                {step.step}
              </h2>
            </div>

            {/* Right Side: Combined Box (Image + Text) */}
            <div className=" rounded-3xl md:w-3/4 lg:mr-35 md:mr-16 w-full bg-white p-8 shadow-lg flex flex-col items-center justify-center text-center relative">
              {/* Step Image inside the box */}
              <div className="flex justify-center mb-4">
                <Image
                  src={step.img}
                  alt={step.step}
                  width={250}
                  height={250}
                  className=""
                />
              </div>

              {/* Instruction Text */}
              <p className="text-lg text-gray-700 max-w-2xl">{step.text}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SampleKitPage;
