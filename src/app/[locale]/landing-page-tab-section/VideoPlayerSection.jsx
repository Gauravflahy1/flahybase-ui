import React, { useState, useRef } from "react";

const VideoStepPlayer = () => {
    const steps = [
        { id: 1, label: "Obtaining The Specimen", video: "/videos/flayrecovery-step1.mp4", description: "The FlahyRecovery™ process begins with obtaining a very small sample of the preserved tumour biopsy or surgically removed tumour tissue." },
        { id: 2, label: "Digitizing TME Biology", video: "/videos/flayrecovery-step2.mp4", description: "The relevant biological information is then digitised via a specialised machine in a process also know as Next Generation Sequencing." },
        { id: 3, label: "Processing The Biology", video: "/videos/flayrecovery-step3.mp4", description: "This digitised biology is then fed to a trained algorithm that process it to assess the status of the TME from the immunological standpoint." },
        { id: 4, label: "Reporting The Result", video: "/videos/flayrecovery-step4.mp4", description: "The result is then put on a report with relevant supporting information and shared via the FlahyRecovery application." },
    ];

    const [currentStep, setCurrentStep] = useState(0);
    const videoRef = useRef(null);

    const handleVideoEnd = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep((prevStep) => prevStep + 1);
        }
    };

    return (
        <div className="bg-[#FDAF8238] py-[50px] h-auto">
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
                            <div className={`absolute top-0 left-[-22px] flex justify-center items-center w-[56px] h-[56px] rounded-full ${index <= currentStep ? "bg-[#2CAEA6] text-white" : "bg-white text-gray-500"} border-[3px] border-[#F0F4F7]`}>
                                <p className="text-[#525E6F] font-semibold text-xl">0{index + 1}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Video Player */}
                <div className="w-full  bg-[#fff] rounded-xl xl:px-20 xl:py-10 py-[15px] px-[15px] h-[100%]">
                    <div className="w-full lg:h-[438px] h-[301px]">
                        <video
                            ref={videoRef}
                            src={steps[currentStep].video}
                            // controls
                            autoPlay
                            muted
                            onEnded={handleVideoEnd}
                            className=" h-full mx-auto"
                        />

                    </div>
                    <p className="text-[#425563] lg:text-lg lg:leading-8 leading-6 text-sm text-left ">
                        {steps[currentStep].description ?? ""}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default VideoStepPlayer;
