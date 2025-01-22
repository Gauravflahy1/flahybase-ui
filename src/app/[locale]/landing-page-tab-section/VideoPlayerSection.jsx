import { useDeviceType } from "@/hooks/useDeviceType";
import { useTranslations } from "next-intl";
import React, { useState, useRef, useEffect } from "react";

const VideoStepPlayer = () => {
    const [isSmallDevice] = useDeviceType();
    const t = useTranslations("landingPage");
    const steps = [
        { id: 1, label: `${t("videoSteps.steps1.label")}`, video: "/videos/flayrecovery-step1.mp4", description: `${t("videoSteps.steps1.description")}` },
        { id: 2, label: `${t("videoSteps.steps2.label")}`, video: "/videos/flayrecovery-step2.mp4", description: `${t("videoSteps.steps2.description")}` },
        { id: 3, label: `${t("videoSteps.steps3.label")}`, video: "/videos/flayrecovery-step3.mp4", description: `${t("videoSteps.steps3.description")}` },
        { id: 4, label: `${t("videoSteps.steps4.label")}`, video: "/videos/flayrecovery-step4.mp4", description: `${t("videoSteps.steps4.description")}` },
    ];

    const [currentStep, setCurrentStep] = useState(0);
    const videoRef = useRef(null);
    const labelRefs = useRef([]);
    const [isVideoCompleted, setIsVideoCompleted] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    const handleVideoEnd = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep((prevStep) => prevStep + 1);
            setIsVideoCompleted(true);
        }
        setIsVideoCompleted(true);
    };

    const handleLabelClick = (index) => {
        if (currentStep === steps.length - 1 || index < currentStep) {
            setCurrentStep(index);
        }
    };

    const handleVideoTimeUpdate = () => {
        if (videoRef.current) {
            setCurrentTime(videoRef.current.currentTime);
            setDuration(videoRef.current.duration);
        }
    };

    useEffect(() => {
        const videoElement = videoRef.current;
        if (videoElement) {
            videoElement.addEventListener("timeupdate", handleVideoTimeUpdate);
            return () => {
                videoElement.removeEventListener("timeupdate", handleVideoTimeUpdate);
            };
        }
    }, []);

    useEffect(() => {
        if (isSmallDevice && labelRefs.current[currentStep]) {
            const labelElement = labelRefs.current[currentStep];
            const parentElement = labelElement.parentElement;

            if (parentElement) {
                // Get the current position of the label and adjust it
                const offsetLeft = labelElement.offsetLeft - 50; // Adjust by 50px (or any value)
                parentElement.scrollTo({
                    left: offsetLeft,
                    behavior: "smooth",
                });
            }
        }
    }, [currentStep]);

    return (
        <div className={`video-player-section ${isVideoCompleted ? "bg-filled" : ""}`}>
            <div className="bg-[#FFEDE3] py-[50px] h-auto">
                <div className="container mx-auto">
                    <h2 className="text-dark2 lg:text-35 text-25 font-medium leading-10 text-center pb-8">
                        {t("videoSteps.title")}
                    </h2>
                    <div>
                        <div className="flex justify-between timer-step pl-[22px] mobile-tabs  mobile-tab-100">
                            {steps.map((step, index) => (
                                <div
                                    key={step.id}
                                    ref={(el) => (labelRefs.current[index] = el)}
                                    className={`flex items-center justify-center timer-content grow video-tab-mob py-4 xl:px-10 lg:px-6 relative
                ${index === currentStep ? "bg-[#2CAEA6] text-white" : "bg-white text-gray-500"}
                font-medium transition duration-300 ${currentStep === steps.length - 1 || index < currentStep ? "cursor-pointer" : ""}`}
                                    onClick={() => handleLabelClick(index)}
                                >
                                    {step.label}
                                    <div
                                        className={`absolute top-0 left-[-22px] flex justify-center items-center w-[56px] h-[56px] rounded-full ${index === currentStep ? "bg-[#2CAEA6] text-white" : "bg-white text-gray-500"
                                            } border-[3px] border-[#F0F4F7]`}
                                    >
                                        <p className={`text-${index === currentStep ? "white" : "[#525E6F]"} font-semibold text-xl`}>
                                            0{index + 1}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Video Player */}
                    <div className="mt-7 w-full relative bg-[#fff] rounded-xl xl:px-20 xl:py-10 py-[15px] px-[15px] h-[100%]">
                        <div
                            className="antialiased appearance-none mr-[30px] absolute h-1 bg-[#2CAEA6] rounded-t top-0 left-1 progress-bar"
                            // style={{ width: `calc(${(currentTime / duration) * 100}% - 10px)` }}
                            style={{ width: `calc(100% - 10px)` }}
                        />
                        <div className="overflow-hidden w-full lg:h-[438px] h-[301px]">
                            <video
                                ref={videoRef}
                                src={steps[currentStep].video}
                                autoPlay
                                muted
                                playsInline
                                onLoadedMetadata={() => (videoRef.current.playbackRate = 0.4)}
                                onEnded={handleVideoEnd}
                                className={`${currentStep === 3 ? "scale-150" : ""} h-full mx-auto`}
                            />
                        </div>
                        <p className="text-[#425563] lg:text-lg lg:leading-8 leading-6 text-sm text-left">
                            {steps[currentStep].description ?? ""}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VideoStepPlayer;
