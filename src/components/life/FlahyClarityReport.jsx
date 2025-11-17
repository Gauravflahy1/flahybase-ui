import Image from 'next/image'
import React from 'react'

const FlahyClarityReport = () => {
    return (
        <div>

            <div className="sm:bg-[url('/life/bg-report-web.webp')] bg-[url('/life/bg-report-mob.webp')] min-h-screen w-full bg-no-repeat bg-cover bg-top py-[30px] lg:py-[70px]">
                <div className="px-2 md:px-20 text-center">
                    <h2 className="lg:text-[36px] text-[20px] lg:leading-[43px] leading-[30px] font-bold sm:px-0 px-[20px] md:mb-[48px] mb-4">
                        The FlahyLife Report

                    </h2>
                </div>

                <div className="container lg:px-[120px] md:px-[80px] sm:px-[50px] px-[30px]">

                    {/* Section 1 - Image Left, Text Right */}
                    <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[50%] before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%]  lg:before:left-[50%] sm:before:left-[48%] before:left-[50%] before:translate-x-[-50%] before:h-full 
sm:before:bg-[url('/life/rectange-line-left.png')] before:bg-[url('/life/rectange-line-left-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px] ">
                        {/* Image */}
                        <div className="order-1 lg:order-1 bg-white rounded-[30px] border-2 border-[#8080804D] shadow-[0px_2px_6px_0px_#0000002E] flex justify-center items-center py-[15px] px-[40px] relative">
                            <Image alt='flahy' height={100} width={370} unoptimized  src={"/life/Disposition_Profile.svg"} className="xl:max-w-[370px] max-w-full" />
                        </div>
                        {/* Text */}
                        <div className="order-2 lg:order-2 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[30px] pl-[50px]">

                            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Section 1A: Susceptibility Profile</h2>

                            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
                                The susceptibility profile highlights your relative susceptibility of developing prevalent conditions when compared to the average susceptibility of your population. This visualization allows you to quickly rank health decisions in order of priority. 
                            </p>
                        </div>
                    </div>

                    {/* Section 2 - Text Left, Image Right */}
                    <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[48%]  before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%] before:left-[50%] before:translate-x-[-50%] before:h-full 
sm:before:bg-[url('/life/rectange-line-right.png')] before:bg-[url('/life/rectange-line-right-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]">
                        {/* Text */}
                        <div className="order-2 lg:order-1 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[50px] pl-[30px]">

                            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Section 1B: Condition Specific Breakdown</h2>

                            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
                                This section lists the associated gene markers that most contribute to your susceptibility. FlahyAI leverages these markers to personalize insights that support prevention and healthier daily choices.
                            </p>
                        </div>
                        {/* Image */}
                        <div className="order-1 lg:order-2 relative">
                            <Image alt='flahy' height={100} width={550} unoptimized  src={"/life/clarity2.svg"} className="w-[550px]  max-w-full" />
                        </div>
                    </div>

                    {/* Section 3 - Image Left, Text Right */}
                    <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[50%] before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%]  lg:before:left-[50%] sm:before:left-[48%] before:left-[50%] before:translate-x-[-50%] before:h-full 
sm:before:bg-[url('/life/rectange-line-left.png')] before:bg-[url('/life/rectange-line-left-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]">
                        {/* Image */}
                        <div className="order-1 lg:order-1 relative">
                            <Image alt='flahy' height={100} width={570} unoptimized src={"/life/clarity3.png"} className="xl:max-w-[570px] max-w-full" />
                        </div>
                        {/* Text */}
                        <div className="order-2 lg:order-2 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[30px] pl-[50px]">

                            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Section 1C: Ancestry Map</h2>

                            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
                                These visuals will reveal populations your ancestors belonged to and their percentage contribution in your genetic code, allowing you to connect with your genetic roots in an engaging and informative way.
                            </p>
                        </div>
                    </div>

                    {/* Section 4 - Text Left, Image Right */}
                    <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[48%]  before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%] before:left-[50%] before:translate-x-[-50%] before:h-full 
sm:before:bg-[url('/life/rectange-line-right.png')] before:bg-[url('/life/rectange-line-right-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]">
                        {/* Text */}
                        <div className="order-2 lg:order-1 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[50px] pl-[30px]">

                            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Section 2A: Metabolic Profile Plot</h2>

                            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
                                This metabolic enzyme activity profile. Each axis represents a liver enzyme (mainly from the CYP450 family) that processes medications. The shaded regions (Slow → Normal → Fast) show how your unique genetic profile affects drug metabolism.
                            </p>
                        </div>
                        {/* Image */}
                        <div className="order-1 lg:order-2 bg-white rounded-[30px] border-2 border-[#8080804D] shadow-[0px_2px_6px_0px_#0000002E] flex justify-center items-center py-[15px] px-[40px] relative">
                            <Image alt='flahy' height={100} width={510} unoptimized  src={"/life/clarity4.png"} className="xl:max-w-[510px]" />
                        </div>
                    </div>

                    {/* Section 5 - Image Left, Text Right */}
                    <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center 
before:content-[''] before:absolute lg:before:top-[53%] sm:before:top-[50%] before:top-[48%] lg:before:w-[50%] sm:before:w-[80%] before:w-[85%]  lg:before:left-[50%] sm:before:left-[48%] before:left-[50%] before:translate-x-[-50%] before:h-full 
sm:before:bg-[url('/life/rectange-line-left.png')] before:bg-[url('/life/rectange-line-left-mob.png')] before:bg-no-repeat before:bg-center before:bg-cover lg:mb-[87px] mb-[50px]">
                        {/* Image */}
                        <div className="order-1 lg:order-1 relative">
                            <Image alt='flahy' height={100} width={570} unoptimized  src={"/life/clarity5.png"} className="xl:max-w-[570px] max-w-full" />
                        </div>
                        {/* Text */}
                        <div className="order-2 lg:order-2 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[30px] pl-[50px]">

                            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Section 2B: Focus Area Wise Breakdown</h2>

                            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
                                The focus area wise breakdown organizes drug-related insights into clear therapeutic categories. This helps you and your healthcare provider see exactly where modifications might be necessary for safer and more effective treatment.
                            </p>
                        </div>
                    </div>

                    {/* Section 6 - Text Left, Image Right */}
                    <div className="grid lg:grid-cols-2 grid-cols-1 relative lg:gap-[60px] gap-[28px] items-center">
                        {/* Text */}
                        <div className="order-2 lg:order-1 lg:px-0 sm:pr-[80px] sm:pl-[80px] pr-[50px] pl-[30px]">

                            <h2 className="md:text-[25px] text-[15px] font-bold leading-[120%] text-black mb-[10px]">Section 2C: Drug Wise Breakdown</h2>

                            <p className="text-normal md:text-lg text-[13px] md:leading-[155%]">
                                The drug-wise break down lists detailed drug recommendations under each focus area. For every medication, the report includes information on biomarker-driven dosage adjustments and provides references to clinical evidence supporting these insights.
                            </p>
                        </div>
                        {/* Image */}
                        <div className="order-1 lg:order-2 relative">
                            <Image alt='flahy' height={100} width={570} unoptimized src={"/life/clarity6.svg"} className="xl:max-w-[570px] max-w-full" />
                        </div>
                    </div>

                </div>


            </div>

        </div>
    )
}

export default FlahyClarityReport

