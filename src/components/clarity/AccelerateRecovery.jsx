import React from 'react'
import PrescriptionIcon from './icons/PrescriptionIcon';
import DosageIcon from './icons/DosageIcon';
import StrengthIcon from './icons/StrengthIcon';
import SavingsIcon from './icons/SavingsIcon';
import ComfortIcon from './icons/ComfortIcon';


const benefits = [
    {
        title: "Personalized Prescription Best Possible Outcome",
        icon: <PrescriptionIcon />,
    },
    {
        title: "Dosage  Just the right amount for you",
        icon: <DosageIcon />,
    },
    {
        title: "Build Lasting Mental Health Strength",
        icon: <StrengthIcon />,
    },
    {
        title: "Save Money and Time on Your Recovery Journey",
        icon: <SavingsIcon />,
    },
    {
        title: "Avoid Discomfort, Reduce Side Effects",
        icon: <ComfortIcon />,
    },
];



const AccelerateRecovery = () => {
    return (
        <div className="bg-[#E4F7F6] lg:py-[50px] py-[30px]">
            <div className="container mx-auto px-4">
                <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] md:px-0  px-4 font-bold text-center mb-10">
                    How FlahyClarity’s Non-Invasive Pharmacogenetic <span className="block">Assessment Will Accelerate Your Recovery</span>
                </h2>

                <div className="grid lg:grid-cols-5 md:grid-cols-3 grid-cols-2 gap-6 ">
                    {benefits.map((item, i) => (
                        <div
                            key={i}
                            className="text-center "
                        >
                            {/* Circle Icon */}
                            <div
                                className="flex justify-center items-center sm:w-[152px] sm:h-[152px] w-[107px] h-[107px] rounded-full mx-auto bg-[#FFFFFFE5] condition-icon"
                            >
                                {item.icon}
                            </div>

                            {/* Title + Description */}
                            <h3 className="font-semibold md:text-lg text-[15px] md:mb-[10px] mb-1 md:mt-[18px] mt-[10px] md:px-[22px]">
                                {item.title}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};




export default AccelerateRecovery;
