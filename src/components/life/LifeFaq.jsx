"use client";
import React, { useState } from "react";
import MinusIcon from "./icons/MinusIcon";
import PlusIcon from "./icons/PlusIcon";

const faqData = [
  {
<<<<<<< HEAD
    question: "How long does it take for my FlahyLife report to come?",
=======
    question: "How long does it take for my reports to come?",
>>>>>>> dev
    answer: (
      <>
        The report will take about 3 weeks to come. You will receive a message that your report is ready to be viewed.
        In case there is any delay, you can email{" "}
        <a
          href="mailto:contact@flahyhealth.com"
          className="font-semibold hover:underline"
        >
          contact@flahyhealth.com
        </a>{" "}
        at any time or call at{" "}
        <a
          href="tel:+916284486429"
          className="font-semibold hover:underline"
        >
          +91&nbsp;6284486429
        </a>.
      </>
    ),
  },
  {
<<<<<<< HEAD
    question: "When will FlahyAI become active for me? ",
    answer:
      " You should be able access FlahyAI through your Flahy account dashboard for use once the FlahyLife report is ready."
  },
   
  {
    question: "Do I need to see a clinician to interpret my drug passport?",
    answer:
      "The drug passport is designed to be very accessible so there is no need for such. Given that, we do recommend discussing your results with a clinician. They can interpret the findings in the context of your overall treatment design."
  },
  {
    question: "What if my drug passport suggests altering my current medication or dosage?",
    answer:
      "In that case, your clinician can use your drug passport to make the relevant changes, for safer and better treatment."
=======
    question: "How is this test different from a regular mental health assessment?",
    answer:
      "This test is powered by your genetics, which makes it truly personalized versus other questionnaire based mental health assessments."
  },
  {
    question: "Do I need to see a clinician to interpret the test report?",
    answer:
      "The report is designed to be very accessible so there is no need for such. Given that, we do recommend discussing your results with a clinician. They can interpret the findings in the context of your overall treatment design."
  },
  {
    question: "What if the report suggests altering my current medication or dosage?",
    answer:
      "In that case, your clinician can use the report to make the relevant changes, for safer and better treatment."
>>>>>>> dev
  }
];


const ClarityFaq = () => {
  // Open first FAQ by default
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-[#fff] lg:py-[70px] py-[30px]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] font-bold md:px-0 px-[57px]">
          FAQ&apos;s
        </h2>
      </div>

      <div className="container !mt-[33px]">
        {faqData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={index}
              className={`border-b border-[#80808033] transition-colors duration-300 ${isOpen
                  ? "bg-[#FFFADE4D] md:py-5 py-4 mb-[20px] border border-[#80808033] rounded-[25px] mt-5"
                  : "md:py-5 py-4"
                }`}
            >
              {/* Question row (click only here) */}
              <div
                className={`flex justify-between items-center text-left lg:px-[32px] px-5 cursor-pointer ${isOpen ? "border-b border-[#80808033] pb-4" : ""
                  }`}
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="font-semibold text-sm lg:text-[18px] md:leading-[155%]">
                  {item.question}
                </h3>
                {isOpen ? (
                  <MinusIcon className="w-5 h-5" />
                ) : (
                  <PlusIcon className="w-5 h-5" />
                )}
              </div>

              {/* Answer (no click handler here) */}
              {isOpen && (
                <p className="mt-3 text-black md:text-lg leading-relaxed lg:px-[32px] px-5">
                  {item.answer}
                </p>
              )}
            </div>

          );
        })}
      </div>
    </div>
  );
};

export default ClarityFaq;
