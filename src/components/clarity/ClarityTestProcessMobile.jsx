"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import RecieveKit from "@public/clarity/0001.gif"
import Schedule from "@public/clarity/0002.gif"
import Digitize from "@public/clarity/0003.gif"
import Personalized from "@public/clarity/0005.gif"

const steps = [
    { id: 1, text: "Receive & Use Your Kit", desc: "Your kit arrives with clear instructions. Collect your sample at home, place it in the prepaid box, and schedule a pickup at your convenience.", img: RecieveKit },
    { id: 2, text: "Schedule Pickup, Using Return Label", desc: "Easily schedule a pickup using the included prepaid return label. No hassle, no stress.", img: Schedule },
    { id: 3, text: "Digitize Your Biology", desc: "We digitize your biology using advanced lab technology to ensure accuracy.", img: Digitize },
    { id: 4, text: "We Analyze Your Biology", desc: "Our team of experts carefully analyzes your biology to extract meaningful insights.", img: "/videos/flahy-step3.mp4" },
    { id: 5, text: "Get Your Personalized Report", desc: "You receive a clear, actionable personalized report tailored to your health journey.", img: Personalized },
];

const ClarityTestProcessMobile = () => {
    const [activeStep, setActiveStep] = useState(1);
    const videoRef = useRef(null);

    useEffect(() => {
        if (activeStep === 4 && videoRef.current) {
            const handleEnded = () => {
                if (activeStep < steps.length) {
                    setActiveStep(activeStep + 1);
                }
            };
            videoRef.current.addEventListener("ended", handleEnded);

            return () => {
                videoRef.current?.removeEventListener("ended", handleEnded);
            };
        }
    }, [activeStep]);

    useEffect(() => {
        // Auto switch GIFs (step 1,2,3,5) after 4 seconds
        if (activeStep !== 4) {
            const timer = setTimeout(() => {
                if (activeStep < steps.length) {
                    setActiveStep(activeStep + 1);
                }
            }, 4000);

            return () => clearTimeout(timer);
        }
    }, [activeStep]);

    return (
        <div className="bg-[#E4F7F6] py-[30px] lg:hidden">
            <div className="container mx-auto px-4">
                <h2 className="text-[26px] leading-[30px] font-bold text-center mb-10">
                    FlahyClarity Test Process
                </h2>

                {/* Step Headers + Expand */}
                <div className="space-y-4 sm:px-[20px] px-4">
                    {steps.map((step) => (
                        <div key={step.id} className="w-full">
                            {/* Step Card */}
                            <div
                                className={`rounded-[15px] border transition-colors duration-300 cursor-pointer flex items-center gap-4 relative z-20 px-6 py-4
                  ${activeStep === step.id
                                        ? "bg-[#87EFE9CC] border-[#87EFE9CC]"
                                        : "bg-[#FFFADEB2] border-[#80808033]"
                                    }`}
                                onClick={() =>
                                    setActiveStep(activeStep === step.id ? null : step.id)
                                }
                            >
                                <div
                                    className={`flex items-center justify-center ml-[-40px] w-[35px] h-[35px] rounded-full text-white text-[20px] font-bold
                    ${activeStep === step.id ? "bg-[#2BAEA6]" : "bg-[#8BD2CA]"}`}
                                >
                                    {step.id}
                                </div>
                                <p className="font-semibold text-[15px]">{step.text}</p>
                            </div>

                            {/* Expanded Content */}
                            {activeStep === step.id && (
                                <div className="mx-auto w-[90%] rounded-[15px] bg-white py-[50px] px-6 text-center shadow-md animate-fadeIn relative z-10 mt-[-50px]">
                                    {activeStep === 4 ? (
                                        <video
                                            ref={videoRef}
                                            src={"/videos/flahy-step3.mp4"}
                                            controls={false}
                                            autoPlay
                                            className="w-full rounded-lg"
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
                                    <p className="text-sm text-black leading-[155%] mt-4">{step.desc}</p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ClarityTestProcessMobile;
