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
        <div className="flex flex-col items-center bg-[#FDAF8238] p-8 min-h-screen">
            <p className="pb-6">
                The FlahyRecovery™ Process Step By Step
            </p>
            <div className="flex space-x-4 mb-6">
                {steps.map((step, index) => (
                    <div
                        key={step.id}
                        className={`flex items-center justify-center w-12 h-12 rounded-full 
              ${index <= currentStep ? "bg-green-500 text-white" : "bg-gray-200 text-gray-500"}
              font-bold transition duration-300`}
                    >
                        {step.label}
                    </div>
                ))}
            </div>

            {/* Video Player */}
            <div className="w-full max-w-lg">
                <video
                    ref={videoRef}
                    src={steps[currentStep].video}
                    // controls
                    autoPlay
                    muted
                    onEnded={handleVideoEnd}
                    className="w-full rounded-lg shadow-lg"
                />
                The FlahyRecovery™ process begins with obtaining a very small sample of the preserved tumour biopsy or surgically removed tumour tissue.
            </div>
        </div>
    );
};

export default VideoStepPlayer;
