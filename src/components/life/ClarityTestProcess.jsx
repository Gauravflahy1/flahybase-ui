"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import RecieveKit from "/public/life/0001.gif";
import Schedule from "/public/life/0002.gif";
import Digitize from "/public/life/0003.gif";
import Personalized from "/public/life/0005.gif";

const steps = [
  { id: 1, text: "Receive & Use Your Kit", desc: "Your non-invasive at-home sample collection kit arrives with clear instructions.", img: RecieveKit, duration: 10000 }, // duration in ms
  { id: 2, text: "Schedule Pickup", desc: "Log in to your Flahy account to schedule pick-up at a convenient time.", img: Schedule, duration: 10000 },
  { id: 3, text: "Your Biology Is Digitized", desc: "We digitize your genetic code so our software can process it.", img: Digitize, duration: 10000 },
  { id: 4, text: "Your Biology Is Analyzed", desc: "Our software analyzes your genetic code and generates a personalized report.", img: "/videos/flahy-step3.mp4" }, // video, no duration needed
  { id: 5, text: "Get Your Personalized Report & AI ", desc: "You are notified when your report and AI are ready for you in your Flahy account.", img: Personalized, duration: 10000 },
];

const ClarityTestProcess = () => {
  const [activeStep, setActiveStep] = useState(1);

  // Auto-advance for GIFs (using duration)
  useEffect(() => {
    const currentStep = steps.find((s) => s.id === activeStep);

    if (currentStep && currentStep.duration && activeStep !== 4) {
      const timer = setTimeout(() => {
        if (activeStep < steps.length) {
          setActiveStep(activeStep + 1);
        }
      }, currentStep.duration);

      return () => clearTimeout(timer);
    }
  }, [activeStep]);

  return (
    <div className="bg-[#E4F7F6] lg:py-[55px] py-[30px]">
      <div className="container mx-auto px-4">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0 px-4 font-bold text-center mb-10">
          FlahyClarity Test Process
        </h2>
        <div className="relative">
          <div className="grid md:grid-cols-2 gap-10 items-center bg-[#FFFFFFB2] border border-[#80808033] py-[px] rounded-[30px] lg:max-w-[85%] ml-auto px-[90px] lg:h-[640px]">
            {/* Left Steps */}
            <div className="lg:space-y-[32px] absolute left-0">
              {steps.map((step) => (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex items-center gap-4 rounded-[15px] md:px-[60px] md:py-4 h-[83px] cursor-pointer
                    ${
                      activeStep === step.id
                        ? "bg-[#87EFE9CC] border-[#87EFE9CC] shadow-[2px_2px_4px_0px_#00000026,inset_0px_4px_34px_0px_#61BCB74D]"
                        : "bg-[#FFFADEB2] border border-[#80808033] hover:bg-[#87EFE9CC] hover:border-[#87EFE9CC] hover:shadow-[2px_2px_4px_0px_#00000026,inset_0px_4px_34px_0px_#61BCB74D]"
                    }`}
                >
                  <div
                    className={`flex items-center justify-center w-[52px] h-[52px] rounded-full text-white text-[32px] font-bold ml-[-83px]
                      ${
                        activeStep === step.id
                          ? "bg-[#2BAEA6]"
                          : "bg-[#8BD2CA] group-hover:bg-[#2BAEA6]"
                      }`}
                  >
                    {step.id}
                  </div>
                  <p className="font-semibold leading-[112%] text-[20px]">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Spacer for grid alignment */}
            <div></div>

            {/* Right Side - Image + Text */}
            <div className="text-center md:text-left">
              {activeStep === 4 ? (
                <video
                  src={"/videos/flahy-step3.mp4"}
                  autoPlay
                  width={412}
                  height={412}
                  muted
                  playsInline
                  className="w-full rounded-lg"
                  onEnded={() => setActiveStep(5)} // 👈 auto change after video ends
                />
              ) : (
                <Image
                  src={
                    steps.find((s) => s.id === activeStep && s.id !== 4)?.img
                  }
                  alt="Kit Image"
                  width={412}
                  height={412}
                  className="w-full"
                />
              )}

              <p className="text-lg text-black leading-[155%] text-center mt-4">
                {steps.find((s) => s.id === activeStep)?.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClarityTestProcess;

"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import RecieveKit from "/public/life/0001.gif";
import Schedule from "/public/life/0002.gif";
import Digitize from "/public/life/0003.gif";
import Personalized from "/public/life/0005.gif";

const steps = [
  { id: 1, text: "Receive & Use Your Kit", desc: "Your non-invasive at-home sample collection kit arrives with clear instructions.", img: RecieveKit, duration: 10000 }, // duration in ms
  { id: 2, text: "Schedule Pickup", desc: "Log in to your Flahy account to schedule pick-up at a convenient time.", img: Schedule, duration: 10000 },
  { id: 3, text: "Your Biology Is Digitized", desc: "We digitize your genetic code so our software can process it.", img: Digitize, duration: 10000 },
  { id: 4, text: "Your Biology Is Analyzed", desc: "Our software analyzes your genetic code and generates a personalized report.", img: "/videos/flahy-step3.mp4" }, // video, no duration needed
  { id: 5, text: "Get Your Personalized Report & AI ", desc: "You are notified when your report and AI are ready for you in your Flahy account.", img: Personalized, duration: 10000 },
];

const ClarityTestProcess = () => {
  const [activeStep, setActiveStep] = useState(1);

  // Auto-advance for GIFs (using duration)
  useEffect(() => {
    const currentStep = steps.find((s) => s.id === activeStep);

    if (currentStep && currentStep.duration && activeStep !== 4) {
      const timer = setTimeout(() => {
        if (activeStep < steps.length) {
          setActiveStep(activeStep + 1);
        }
      }, currentStep.duration);

      return () => clearTimeout(timer);
    }
  }, [activeStep]);

  return (
    <div className="bg-[#E4F7F6] lg:py-[55px] py-[30px]">
      <div className="container mx-auto px-4">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0 px-4 font-bold text-center mb-10">
          FlahyLife Test Process
        </h2>
        <div className="relative">
          <div className="grid md:grid-cols-2 gap-10 items-center bg-[#FFFFFFB2] border border-[#80808033] py-[px] rounded-[30px] lg:max-w-[85%] ml-auto px-[90px] lg:h-[640px]">
            {/* Left Steps */}
            <div className="lg:space-y-[32px] absolute left-0">
              {steps.map((step) => (
                <div
                  key={step.id}
                  onClick={() => setActiveStep(step.id)}
                  className={`flex items-center gap-4 rounded-[15px] md:px-[60px] md:py-4 h-[83px] cursor-pointer
                    ${
                      activeStep === step.id
                        ? "bg-[#87EFE9CC] border-[#87EFE9CC] shadow-[2px_2px_4px_0px_#00000026,inset_0px_4px_34px_0px_#61BCB74D]"
                        : "bg-[#FFFADEB2] border border-[#80808033] hover:bg-[#87EFE9CC] hover:border-[#87EFE9CC] hover:shadow-[2px_2px_4px_0px_#00000026,inset_0px_4px_34px_0px_#61BCB74D]"
                    }`}
                >
                  <div
                    className={`flex items-center justify-center w-[52px] h-[52px] rounded-full text-white text-[32px] font-bold ml-[-83px]
                      ${
                        activeStep === step.id
                          ? "bg-[#2BAEA6]"
                          : "bg-[#8BD2CA] group-hover:bg-[#2BAEA6]"
                      }`}
                  >
                    {step.id}
                  </div>
                  <p className="font-semibold leading-[112%] text-[20px]">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Spacer for grid alignment */}
            <div></div>

            {/* Right Side - Image + Text */}
            <div className="text-center md:text-left">
              {activeStep === 4 ? (
                <video
                  src={"/videos/flahy-step3.mp4"}
                  autoPlay
                  width={412}
                  height={412}
                  muted
                  playsInline
                  className="w-full rounded-lg"
                  onEnded={() => setActiveStep(5)} // 👈 auto change after video ends
                />
              ) : (
                <Image
                  src={
                    steps.find((s) => s.id === activeStep && s.id !== 4)?.img
                  }
                  alt="Kit Image"
                  width={412}
                  height={412}
                  className="w-full"
                />
              )}

              <p className="text-lg text-black leading-[155%] text-center mt-4">
                {steps.find((s) => s.id === activeStep)?.desc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClarityTestProcess;
