import React, { useState, useRef } from "react";

const VideoStepPlayer = () => {
    const steps = [
        { id: 1, label: "Obtaining The Specimen", video: "https://www.w3schools.com/html/mov_bbb.mp4" },
        { id: 2, label: "Digitizing TME Biology", video: "https://www.w3schools.com/html/movie.mp4" },
        { id: 3, label: "Processing The Biology", video: "https://www.w3schools.com/html/mov_bbb.mp4" },
        { id: 4, label: "Reporting The Result", video: "https://www.w3schools.com/html/movie.mp4" },
    ];

    const [currentStep, setCurrentStep] = useState(0);
    const videoRef = useRef(null);

    const handleVideoEnd = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep((prevStep) => prevStep + 1);
        }
    };

    return (
        <div className="bg-[#FDAF8238] py-[50px] min-h-screen">
            <div className="container mx-auto">
                <h2 className='text-dark2 lg:text-35 text-25 font-medium leading-10 text-center pb-8'>
                     The FlahyRecovery™ Process Step By Step
                </h2>
                <div className="flex mb-7 justify-between timer-step pl-[22px] mobile-tabs">
                    {steps.map((step, index) => (
                        <div
                            key={step.id}
                            className={`flex items-center justify-center timer-content grow  video-tab-mob  py-4 xl:px-10 relative
                ${index <= currentStep ? "bg-[#2CAEA6] text-white" : "bg-white text-gray-500"}
                font-medium transition duration-300`}
                        >
                            {step.label}
                            <div className="absolute top-0 left-[-22px] flex justify-center items-center w-[56px] h-[56px] rounded-full bg-white border-[3px] border-[#F0F4F7]">
                                <p className="text-[#525E6F] font-semibold text-xl">01</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Video Player */}
                <div className="w-full xl:px-20 xl:py-10  bg-[#fff] rounded-xl">
                    <video
                        ref={videoRef}
                        src={steps[currentStep].video}
                        // controls
                        autoPlay
                        muted
                        onEnded={handleVideoEnd}
                        className="w-full rounded-lg shadow-lg"
                    />
                    <p className="text-[#425563] text-lg mt-5 text-left">The FlahyRecovery™ process begins with obtaining a very small sample of the preserved tumour biopsy or surgically removed tumour tissue.</p>
                </div>
            </div>
        </div>
    );
};

export default VideoStepPlayer;
