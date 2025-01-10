import React from 'react'
import { getOverviewImmuneStates } from '../data'
import Image from 'next/image'
import ListItem from '@/components/shared/components/ListItems'

const ClinicalUtility = () => {
    const immuneStates = getOverviewImmuneStates(false)
    const content = ['A specificity exceeding 70% across all three subtypes: EI/MI/SI.', 'A sensitivity exceeding 70% across all three subtypes: EI/MI/SI.']

    const cancerTypes = [
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        { name: "Breast Cancer", src: "/images/breast-cancer.svg" },
        // { name: "Non Small Cell Lung Cancer", src: "/images/non-small-cell-lung-cancer.svg" },
        // { name: "Gastric Cancer", src: "/images/gastric-cancer.svg" },
        // { name: "Head and Neck Cancer", src: "/images/head-and-neck-cancer.svg" },
        // { name: "Skin Cancer", src: "/images/skin-cancer.svg" },
        // { name: "Colon Cancer", src: "/images/colon-cancer.svg" },
        // { name: "Kidney Cancer", src: "/images/kidney-cancer.svg" },
        // { name: "Pancreatic Cancer", src: "/images/pancreatic-cancer.svg" },
        // { name: "Brain Cancer", src: "/images/brain-cancer.svg" },
        // { name: "Esophageal Cancer", src: "/images/esophageal-cancer.svg" },
        // { name: "Prostate Cancer", src: "/images/prostate-cancer.svg" },
        // { name: "Bladder Cancer", src: "/images/bladder-cancer.svg" }
    ];

    return (
        <div>
            <section className='bg-[#EAF7F7]'>
                <p>
                    Leverage the Power of Targeted RNA Sequencing To Digitize Relevant TME Biology & an AI Algorithm To Process It
                </p>
                <div className="flex flex-wrap">
                    <div
                        className="flex-1 min-w-[calc(50%-0.5rem)] md:min-w-[calc(50%-1rem) p-4 m-1 rounded-md"
                    >
                        <p>
                            Focusing on the RNA is key to digitizing gene expression. RNA is the instruction set for protein synthesis.
                        </p>
                        <p>
                            Targeting specific RNA Transcripts linked to the FlahyRecovery Gene Panel improves digitization robustness and use of FFPE.
                        </p>
                    </div>
                    <div
                        className="flex-1 min-w-[calc(50%-0.5rem)] md:min-w-[calc(50%-1rem) p-4 m-1 rounded-md"
                    >
                        <p>The FlahyRecovery Gene Panel consists if 1275 genes associated to immune system functioning. Click here to view the panel</p>
                        <p>A trained AI algorithm allows to comprehensible process the digitized biology.</p>
                    </div>
                </div>
            </section>
            <section className='bg-[#F6F6F2]'>
                Summary Descriptions on Clinical Utility of FlahyRecovery™ Subtype Results  <div>
                    <div className='flex flex-col'>
                        {immuneStates.map((item, index) => {
                            return <div key={`${item.heading}-${index}`} className='flex'>
                                <div>
                                    <Image
                                        width={200}
                                        height={200}
                                        src={item.imageSrc}
                                        alt={`immune-state-${index}`}
                                    />
                                </div>
                                <div className='flex flex-col'>
                                    <p>{item.heading}</p>
                                    <ListItem items={item.content} dotColor={item.color} dotSize={10} />

                                </div>
                            </div>
                        })}
                    </div>
                </div>

            </section>
            <section className='bg-[#D8EFEE]'>
                <p>
                    FlahyRecovery™ provides actionable results on the following solid tumors.
                </p>
                <div className='flex gap-4'>
                    {cancerTypes.map((cancerType, index) => {
                        return <div key={`${cancerType}-${index}`} className='flex flex-col'>
                            <div className='bg-white'>
                                <Image
                                    width={100}
                                    height={100}
                                    src={cancerType.src}
                                />
                            </div>
                            <p>
                                {cancerType.name}
                            </p>
                        </div>
                    })}
                </div>

            </section>
            <section>
                <p>
                    The FlahyRecovery test has:
                </p>
                <Image
                    width={100}
                    height={100}
                    src="/images/the-FlahyRecovery-test.svg"

                />
                <ListItem dotColor={"#2CAEA6"} items={content} dotSize={10} />
            </section>
        </div>
    )
}

export default ClinicalUtility