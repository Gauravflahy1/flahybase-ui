import React from 'react'
import { clinicalUtilityStates } from '../data'
import Image from 'next/image'
import ListItem from '@/components/shared/components/ListItems'
import { useTranslations } from 'next-intl'

const ClinicalUtility = () => {
    const t = useTranslations('landingPage.ClinicalUtility');

    const content = [
        t('specificity'),
        t('sensitivity')
    ];

    const openPdf = (fileName) => window.open(`/pdf/${fileName}`, "_blank");

    const cancerTypes = [
        { name: t('cancerTypes.breastCancer'), src: "/images/breast-cancer.svg" },
        { name: t('cancerTypes.nonSmallCellLungCancer'), src: "/images/non-small-cell-lung-cancer.svg" },
        { name: t('cancerTypes.gastricCancer'), src: "/images/gastric-cancer.svg" },
        { name: t('cancerTypes.headAndNeckCancer'), src: "/images/head-and-neck-cancer.svg" },
        { name: t('cancerTypes.skinCancer'), src: "/images/skin-cancer.svg" },
        { name: t('cancerTypes.colonCancer'), src: "/images/colon-cancer.svg" },
        { name: t('cancerTypes.kidneyCancer'), src: "/images/kidney-cancer.svg" },
        { name: t('cancerTypes.pancreaticCancer'), src: "/images/pancreatic-cancer.svg" },
        { name: t('cancerTypes.brainCancer'), src: "/images/brain-cancer.svg" },
        { name: t('cancerTypes.esophagealCancer'), src: "/images/esophageal-cancer.svg" },
        { name: t('cancerTypes.prostateCancer'), src: "/images/prostate-cancer.svg" },
        { name: t('cancerTypes.bladderCancer'), src: "/images/bladder-cancer.svg" },
        { name: t('cancerTypes.cervicalCancer'), src: "/images/cervical-cancer.svg" },
        { name: t('cancerTypes.liverCancer'), src: "/images/liver-cancer.svg" }
    ];

    const instructionsForUse = [
        {
            name: t('instructionsForUse'),
            pdfPath: "FlahyRecovery™ Instructions For Use.pdf"
        },
        {
            name: t('assayPaperDescription'),
            pdfPath: "FlahyRecovery™ Immune Subtyping Assay Paper.pdf"
        },
    ]

    return (
        <div>
            <section className='bg-lightGreen lg:py-[50px] py-[30px]'>
                <div className='container mx-auto'>
                    <h2 className='text-dark2 lg:text-35 text-25 font-medium pb-2'>
                        {t('header')}
                    </h2>

                    <div className="grid lg:grid-cols-2 grid-cols-1 lg:gap-10 gap-5 mt-8">
                        <div className='flex gap-4 items-center ' data-aos="fade-right">
                            <div className='flex flex-col justify-between md:gap-20 gap-5'>
                                <p className='text-left lg:text-lg text-sm text-[#425563]'>
                                    {t('description1')}
                                </p>
                                <p className='text-left lg:text-lg text-sm text-[#425563]'>
                                    {t('description2')}
                                </p>
                            </div>
                            <Image
                                width={290}
                                height={293}
                                className='w-full leverage-img-mob'
                                alt='flahyrecovery leverage'
                                src='/images/flahy-leverage-1.svg'
                            />
                        </div>
                        <div className='flex gap-4 items-center' data-aos="fade-left">
                            <Image
                                width={290}
                                height={293}
                                className='w-full leverage-img-mob'
                                alt='flahyrecovery leverage'
                                src='/images/flahy-leverage-2.svg'
                            />
                            <div className='flex flex-col justify-between md:gap-20 gap-5'>
                                <p className='text-left lg:text-lg text-sm  text-[#425563]'>
                                    {t.rich("description3", {
                                        click: <span onClick={() => openPdf("FlahyRecovery™1275GenePanel.pdf")} key="description3" className="cursor-pointer text:sm color black font-bold">{t("clickHere")}</span>,
                                    })}
                                </p>
                                <p className='text-left lg:text-lg text-sm text-[#425563]'>{t("description4")}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className='bg-[#F6F6F2] lg:py-[50px] py-[30px]'>
                <div className="container">
                    <h2 className='text-dark2 lg:text-35 text-25 font-medium leading-10 text-center pb-7'>
                        {t('summaryHeader')}
                    </h2>
                    <div className='subtype-result lg:mb-0 mb-7'>
                        {clinicalUtilityStates(t).map((item, index) => {
                            return <div key={`${item.heading}-${index}`} className='grid grid-cols-12 lg:mb-10 mb-6 lg:mt-8 mt-4 elevated-grid gap-[10px] items-center'>
                                <div style={{ backgroundColor: item.bgColor }} className='lg:col-span-6 col-span-12 lg:p-10 p-4 flex items-center justify-center lg:rounded-[80px] rounded-[40px] modern-order-1' data-aos={`${index == 1 ? "fade-left" : "fade-right"}`}>
                                    <Image
                                        width={329}
                                        height={348}
                                        src={item.imageSrc}
                                        alt={`immune-state-${index}`}
                                    />
                                </div>
                                <div className='col-span-1'></div>
                                <div className='lg:col-span-5 col-span-12 flex flex-col modern-order-2' data-aos={`${index == 1 ? "fade-right" : "fade-left"}`}>
                                    <p className='text-[#2D394B] lg:text-35 uppercase text-25 text-medium text-left'>{item.heading}</p>
                                    <ListItem items={item.content} dotColor={item.color} dotSize={10} dotBgColor={item.bgColor} />
                                </div>
                            </div>
                        })}
                    </div>
                </div>
            </section>
            <section className='bg-lightGreen lg:py-[50px] py-[30px]'>
                <div className="container">
                    <h2 className='text-dark2 lg:text-35 text-25 font-medium pb-2 lg:px-20 px-0'>
                        {t('actionableResultsHeader')}
                    </h2>
                    <div className='flex flex-wrap justify-center md:gap-[45px] gap-[20px] lg:mt-8 mt-4 items-start'>
                        {cancerTypes.map((cancerType, index) => {
                            return <div key={`${cancerType}-${index}`} className='flex flex-col justify-center items-center gap-3'>
                                <div className='bg-white border-2 border-[#2CAEA6] flex justify-center items-center md:w-[170px] w-[150px] md:h-[170px] h-[150px] rounded-full cancer-image-section hover:bg-[#f5f5f5] ease-in duration-300 overflow-hidden solid-Tumour-box'>
                                    <Image
                                        width={50}
                                        height={50}
                                        alt='flahy recovery tumours'
                                        src={cancerType.src}
                                        className=''
                                    />
                                </div>
                                <p className='text-[#2D394B] font-medium w-[150px]'>
                                    {cancerType.name}
                                </p>
                            </div>
                        })}
                    </div>
                </div>

            </section>
            <section className='bg-white lg:py-[50px] py-[30px]'>
                <div className="container">
                    <div className="flex lg:flex-row flex-col lg:gap-10 gap-4 justify-center items-center flahy-text description-flahy">
                        <Image
                            width={177}
                            height={141}
                            src="/images/the-FlahyRecovery-test.svg"
                            alt="Flahy Recovery Test"
                        />
                        <div>
                            <p className='text-left text-[#2D394B] lg:text-35 text-25 mb-5 font-medium'>
                                {t('testDescription')}
                            </p>
                            <ListItem dotColor={"#2CAEA6"} items={content} dotSize={10} dotBgColor={"#2caea63d"} />
                        </div>
                    </div>
                </div>
            </section>
            <section className='bg-[#F0F4F7] lg:py-[50px] py-[30px]'>
                <div className="container">
                    <div className='lg:max-w-[75%] max-w-[100%] mx-auto'>
                        <div className='lg:px-5 px-[13px] lg:py-3 py-2 bg-[#2caea536] rounded-[5px] mx-auto w-fit mb-[15px]'>
                            <Image
                                width={50}
                                height={63}
                                className='w-full file-icon-image'
                                alt='FlahyRecovery icon file'
                                src='/images/flahyfile-icon.svg'
                            />
                        </div>
                        <h2 className='text-dark2 lg:text-35 text-25 font-medium'>
                            {t('understandHowWorksHeader')}
                        </h2>
                        <div className='flex xl:flex-nowrap flex-wrap xl:gap-24 gap-[25px] lg:mt-[25px] mt-[18px] lg:mb-[20px] lg:items-stretch justify-center items-center'>
                            {instructionsForUse.map((item, index) => {
                                    return <div key={`instructions-${index}`} className='text-left text-lg flex flex-col justify-between items-center'>
                                        <p className='lg:whitespace-nowrap  mb-4'>
                                            {item.name}
                                        </p>
                                        <div>
                                            <button
                                                onClick={() => openPdf(`${item.pdfPath}`)} className="register-button flex items-center gap-[10px] w-fit !mt-0">
                                                <Image src="/images/download-icon-new.svg"
                                                    height={15}
                                                    width={15}
                                                    alt="Flahy Recovery Download icon"
                                                />
                                                {t('download')}
                                            </button>
                                        </div>
                                    </div>
                                })

                            }
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ClinicalUtility