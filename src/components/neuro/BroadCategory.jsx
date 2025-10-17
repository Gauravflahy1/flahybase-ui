"use client";
import React from "react";

const categories = [
  {
    title: "Pain",
    groups: [
      { drugs: ["Tramadol", "Methadone", "Pregabalin", "Buprenorphine"] },
    ],
  },
  {
    title: "Narcolepsy",
    groups: [
      {
        drugs: [
          "Modigliani",
          "Armodafinil",
          "Methylphenidate",
          "Dextroamphetamine",
          "Pitolisant",
        ],
      },
    ],
  },
  {
    title: "Neurodegeneration/Memory Aid",
    groups: [
      {
        drugs: [
          "Levetiracetam",
          "Triangular",
          "Triazolam",
          "Alprazolam",
          "Clorazepate",
        ],
      },
    ],
  },
  {
    title: "Movement",
    groups: [
      {
        drugs: [
          "Lorazepam",
          "Triazolam",
          "Diazepam",
          "Alprazolam",
          "Clorazepate",
        ],
      },
    ],
  },
  {
    title: "Epilepsy",
    groups: [
      {
        drugs: [
          "Levetiracetam",
          "Lamotrigine",
          "Valproate",
          "Carbamazepine",
          "Oxcarbazepine",
        ],
      },
    ],
  },
  {
    title: "Neurodevelopment",
    groups: [
      { drugs: ["Aripiprazole", "Haloperidol", "Cannabidiol", "Aripiprazole"] },
    ],
  },
];

const BroadCategory = () => {
  return (
    <div className="bg-[#fff] lg:py-[70px] py-[30px]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] font-bold sm:px-0 px-[20px]">
          Broad Categories of Drugs
        </h2>
        <h4 className="lg:text-[25px] text-lg lg:leading-[43px] leading-[30px] font-medium my-2">
          From Over 40+ Drugs
        </h4>
        <p className="text-[#4F4F4F] md:leading-[24px] leading-[18px] md:text-lg text-sm xl:px-[145px] text-center">
          There are many excellent treatment options available, but navigating
          them yourself would take considerable time. With all the potential
          side effects and trial-and-error approaches, FlahyNeuro is your best
          solution for finding the right medication quickly and safely. Below
          are some of the medications covered by FlahyNeuro for common mental
          health conditions.
        </p>
      </div>

      {/* Grid Layout for All Categories */}
      <div className="container mx-auto px-4 !mt-[50px] grid lg:grid-cols-2 gap-[40px]">
        {categories.map((cat, i) => (
          <div
            key={i}
            className="bg-[#FFFADE4D] border border-[#80808033] rounded-[35px] md:pt-[50px] py-[34px] md:px-[32px] px-5 h-full relative"
          >
            <h3 className="bg-[#E4F7F6] text-black py-3 shadow-[0_4px_10px_0_#0000001A] rounded-full md:text-[20px] text-[15px] font-bold leading-[20px] md:h-[48px] h-[43px] flex items-center absolute left-[50%] translate-x-[-50%] top-[-24px] md:px-[44px] px-4 whitespace-nowrap">
              {cat.title}
            </h3>

            {cat.groups.map((group, j) => (
              <div key={j}>
                {group.name && (
                  <p className="font-medium text-sm mb-2">{group.name}</p>
                )}
                <div className="grid md:grid-cols-3 grid-cols-2 gap-[15px]">
                  {group.drugs.map((drug, k) => (
                    <span
                      key={k}
                      className="py-[15px] px-[1px] md:text-[15px] md:leading-5 font-medium md:h-[50px] rounded-full text-sm content-gradient text-center break-all"
                    >
                      {drug}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default BroadCategory;
