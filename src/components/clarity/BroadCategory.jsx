"use client";
import React from "react";

const categories = [
  {
    title: "Depression",
    groups: [
      {
        name: "Selective Serotonin Reuptake Inhibitors (SSRIs)",
        drugs: ["Citalopram", "Escitalopram", "Fluoxetine", "Sertraline"],
      },
      {
        name: "Serotonin & Norepinephrine Reuptake Inhibitors (SNRIs)",
        drugs: ["Duloxetine", "Venlafaxine", "Desvenlafaxine", "Levomilnacipran"],
      },
      {
        name: "Tricyclic Antidepressants (TCAs)",
        drugs: ["Clomipramine", "Desipramine", "Trimipramine", "Protriptyline"],
      },
      {
        name: "Monoamine Oxidase Inhibitors (MAOIs)",
        drugs: ["Selegiline", "Phenelzine", "Isocarboxazid", "Tranylcypromine"],
      },
    ],
  },
  {
    title: "Anxiety",
    groups: [
      { drugs: ["Lorazepam", "Triazolam", "Diazepam", "Alprazolam", "Clorazepate"] },
    ],
  },
  {
    title: "ADHD Stimulants & Non Stimulants",
    groups: [{ drugs: ["Atomoxetine", "Modafinil", "Guanfacine"] }],
  },
  {
    title: "Mood Disorders",
    groups: [{ drugs: ["Carbamazepine", "Clobazam", "Lamotrigine", "Pregabalin"] }],
  },
  {
    title: "Hallucinations",
    groups: [{ drugs: ["Risperidone", "Olanzapine", "Aripiprazole", "Lurasidone"] }],
  },
];

const BroadCategory = () => {
  const depressionCategory = categories[0];
  const otherCategories = categories.slice(1);

  return (
    <div className="bg-[#fff] lg:py-[70px] py-[30px]">
      <div className="container mx-auto px-4 text-center">
        <h2 className="lg:text-[36px] text-[26px] lg:leading-[43px] leading-[30px] font-bold sm:px-0 px-[40px]">
          Broad Categories of Drugs
        </h2>
        <h4 className="lg:text-[25px] text-lg lg:leading-[43px] leading-[30px] font-medium my-2">
          From Over 65+ Drugs 
        </h4>
        <p className="text-[#4F4F4F] md:leading-[24px] leading-[18px] md:text-lg text-sm xl:px-[145px] text-center">
          There are many excellent treatment options available, but navigating them yourself would take considerable time. With all the potential side effects and trial-and-error approaches, FlahyClarity is your best solution for finding the right medication quickly and safely. Below are some of the medications covered by FlahyClarity for common mental health conditions.
        </p>
      </div>

      {/* Two Column Layout */}
      <div className="container mx-auto px-4 !mt-[50px] grid lg:grid-cols-2 lg:gap-6 gap-[38px]">
        {/* Left Column: Depression */}
        <div className="lg:col-span-1">
          <div className="bg-[#FFFADE4D] border border-[#80808033] rounded-[35px] md:py-[50px] py-[34px] md:px-[32px] px-5 h-full relative">
            <h3 className="bg-[#E4F7F6] text-black py-3 shadow-[0_4px_10px_0_#0000001A] rounded-full md:text-[20px] text-[15px] font-bold leading-[20px] md:h-[48px] h-[43px] flex items-center absolute left-[50%] translate-x-[-50%] top-[-24px] md:px-[44px] px-4">
              {depressionCategory.title}
            </h3>

            {depressionCategory.groups.map((group, idx) => (
              <div key={idx} className="md:mb-[36px] mb-4">
                {group.name && <p className="font-medium md:text-lg text-xs leading-[122%] mb-2 md:leading-[30px] ">{group.name}</p>}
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
        </div>

        {/* Right Column: Other Categories stacked vertically */}
        <div className="lg:col-span-1 flex flex-col md:gap-[50px] gap-[40px]">
          {otherCategories.map((cat, i) => (
            <div
              key={i}
              className="bg-[#FFFADE4D] border border-[#80808033] rounded-[35px] md:pt-[50px] py-[34px] md:px-[32px] px-5 h-full relative"
            >
              <h3 className="bg-[#E4F7F6] text-black py-3 shadow-[0_4px_10px_0_#0000001A] rounded-full md:text-[20px] text-[15px] font-bold leading-[20px] md:h-[48px] h-[43px] flex items-center absolute left-[50%] translate-x-[-50%] top-[-24px] md:px-[44px] px-4 whitespace-nowrap">
                {cat.title}
              </h3>

              {cat.groups.map((group, j) => (
                <div key={j} className="">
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
    </div>
  );
};

export default BroadCategory;
