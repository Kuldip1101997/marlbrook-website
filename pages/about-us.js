import React from 'react'

function AboutUs() {
    return (
        <div className="bg-white w-full md:pt-24 pt-[92px]">
            <section className="bg-white w-full relative flex flex-col justify-center items-center">
                <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
                    <div className="grid md:grid-cols-3 grid-cols-1 w-full md:gap-0 gap-5">
                        <div className='col-span-2 w-full pr-5'>
                            <p className='text-custom-darkBlue md:text-[64px] text-[32px] italic font-normal AveriaSerifLibre'>About Us</p>
                            <p className='text-black md:text-2xl text-base font-normal AveriaSansLibre'>Marlbrooks Chartered Surveyors is an independent firm, regulated by the RICS, with no links or ties to any bank or building society. This enables us to focus entirely on our clients and their requirements. We offer a full range of services to guide our clients through the home purchasing process.</p>
                            <p className='text-black md:text-2xl text-base font-normal AveriaSansLibre pt-5'>These include RICS Home Surveys Level 3 (formerly known as Building Surveys), RICS Home Surveys Level 2 Surveys (formerly known as HomeBuyer Surveys), RICS Home Surveys Level 1 (formerly known as Condition Report) and Private Property Valuation Services. We help our clients assess their requirements and then recommend the most suitable report and level of detail.</p>
                            <p className='text-black md:text-2xl text-base font-normal AveriaSansLibre pt-5'>{`Our success is based on sound principles including a strong belief in the role of the independent Chartered Surveyor, a clear understanding of our clients’ needs and their right to receive independent advice that is both personal and professional.`}</p>
                        </div>
                        <div className='flex justify-end items-end'>
                            <img className='w-full h-full' src='/aboutUs-background.png' />
                        </div>
                    </div>
                    <div className='md:pt-10 pt-5'>
                        <p className='text-custom-darkBlue md:text-[64px] text-[32px] italic font-normal AveriaSerifLibre'>Surveys</p>
                        <p className='text-black md:text-2xl text-base font-normal AveriaSansLibre'>Buying a home or property is a huge commitment. At Marlbrooks Chartered Surveyors, we are committed to helping our clients make the right decision.</p>
                        <p className='text-black md:text-2xl text-base font-normal AveriaSansLibre pt-5'>We offer a range of property Survey services to suit your needs. Whether you’re a first timer or an experienced buyer or investor our Surveyors can help you save money through assessing a property’s condition and helping you decide whether it is a safe investment as well as giving you the information required to secure a fair price during negotiations.</p>
                        <p className='text-black md:text-2xl text-base font-normal AveriaSansLibre pt-5'>Our Surveys will help you avoid costly unforeseen surprises. With clear advice and simple to follow recommendations, our Survey Reports offer peace of mind on your property purchases.</p>
                    </div>
                </div>
            </section>

            <section className="bg-custom-darkBlues w-full md:py-20 py-5 md:px-0 px-5">
                <div className="max-w-7xl mx-auto w-full">
                    <div className="grid md:grid-cols-3 grid-cols-1 w-full gap-5">
                        <div className="border border-white rounded-[7px] md:p-10 p-5 bg-[#FFFFFF35] flex flex-col justify-center items-center">
                            <p className="text-white md:text-2xl text-xl italic AveriaSerifLibre">RICS Home Survey Level 1</p>
                            <p className="text-white text-base italic AveriaSerifLibre pt-2">{`A high quality RICS approved report carried out by one of Marlbrooks’s RICS accredited local Surveyors. The RICS Home Survey Level 1 (formerly known as a ‘Condition Report’) provides an insight into the condition of the property, highlighting issues that should be identified before you buy or sell a residential property.`}</p>
                            {/* <button className='bg-custom-darkBlues h-14 w-32 rounded-[5px] text-white italic font-normal text-base mt-5 AveriaSerifLibre'>Know more</button> */}
                        </div>
                        <div className="border border-white rounded-[7px] md:p-10 p-5 bg-[#FFFFFF35] flex flex-col justify-center items-center">
                            <p className="text-white md:text-2xl text-xl italic AveriaSerifLibre">RICS Home Survey Level 2</p>
                            <p className="text-white text-base italic AveriaSerifLibre pt-2">{`A high quality RICS approved Survey carried out by one of Marlbrooks’s RICS accredited local Surveyors. The RICS Home Survey Level 2 which was formerly known as an ‘RICS HomeBuyer Survey’ is an informative, reliable, and cost-effective report providing clear and concise advice regarding any serious problems or specific risks a property may have.`}</p>
                            {/* <button className='bg-custom-darkBlues h-14 w-32 rounded-[5px] text-white italic font-normal text-base mt-5 AveriaSerifLibre'>Know more</button> */}
                        </div>
                        <div className="border border-white rounded-[7px] md:p-10 p-5 bg-[#FFFFFF35] flex flex-col justify-center items-center">
                            <p className="text-white md:text-2xl text-xl italic AveriaSerifLibre">RICS Home Survey Level 3</p>
                            <p className="text-white text-base italic AveriaSerifLibre pt-2">{`A high quality RICS approved Survey carried out by one of Marlbrooks’s RICS accredited local Surveyors. An RICS Home Survey Level 3 (formerly known as a ‘Building Survey’) is a detailed inspection of each of the external and internal elements of a property, as far as they are accessible.`}</p>
                            {/* <button className='bg-custom-darkBlues h-14 w-32 rounded-[5px] text-white italic font-normal text-base mt-5 AveriaSerifLibre'>Know more</button> */}
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white w-full relative flex flex-col justify-center items-center">
                <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
                    <p className='text-custom-darkBlue md:text-[64px] text-[32px] italic font-normal AveriaSerifLibre'>Valuations</p>
                    <p className='text-black md:text-2xl text-base font-normal italic AveriaSansLibre'>Valuation Report - What is it?</p>
                    <p className='text-black md:text-2xl text-base font-normal italic AveriaSansLibre pt-5'>Whether you are purchasing or investing in a property, need a valuation for legal reasons or are unsure of the value of your home or property assets, you may need a Valuation Report. By appointing a qualified and experienced Chartered Surveyor who is also a Registered Valuer, you are more likely to obtain an accurate and reliable valuation which depending on the specific purpose, will be most credible when dealing with third parties. Marlbrooks Chartered Surveyors can act both for individual clients or on a jointly appointed basis if required.</p>
                </div>
            </section>

            <section className="bg-custom-darkBlues w-full md:py-20 py-5 md:px-0 px-5 border-b	border-white">
                <div className="max-w-7xl mx-auto w-full">
                    <div className="grid md:grid-cols-4 grid-cols-1 w-full gap-5">
                        <div className="border border-white rounded-[5px] bg-[#FFFFFF35] h-[175px] flex flex-col justify-center items-center" style={{ background: 'linear-gradient(130.3deg, rgba(151, 151, 151, 0.25) 43.77%, rgba(151, 151, 151, 0.25) 43.77%)' }}>
                            <p className='text-white font-normal text-center text-2xl italic AveriaSerifLibre'>Market <br />Valuations</p>
                        </div>
                        <div className="border border-white rounded-[5px] bg-[#FFFFFF35] h-[175px] flex flex-col justify-center items-center" style={{ background: 'linear-gradient(130.3deg, rgba(151, 151, 151, 0.25) 43.77%, rgba(151, 151, 151, 0.25) 43.77%)' }}>
                            <p className='text-white font-normal text-center text-2xl italic AveriaSerifLibre'>Retrospective <br />Valuations</p>
                        </div>
                        <div className="border border-white rounded-[5px] bg-[#FFFFFF35] h-[175px] flex flex-col justify-center items-center" style={{ background: 'linear-gradient(130.3deg, rgba(151, 151, 151, 0.25) 43.77%, rgba(151, 151, 151, 0.25) 43.77%)' }}>
                            <p className='text-white font-normal text-center text-2xl italic AveriaSerifLibre'>Probate & <br />Inheritance Tex <br />Valuations</p>
                        </div>
                        <div className="border border-white rounded-[5px] bg-[#FFFFFF35] h-[175px] flex flex-col justify-center items-center" style={{ background: 'linear-gradient(130.3deg, rgba(151, 151, 151, 0.25) 43.77%, rgba(151, 151, 151, 0.25) 43.77%)' }}>
                            <p className='text-white font-normal text-center text-2xl italic AveriaSerifLibre'>Capital Gaings Tex <br />Valuations</p>
                        </div>
                        <div className="border border-white rounded-[5px] bg-[#FFFFFF35] h-[175px] flex flex-col justify-center items-center" style={{ background: 'linear-gradient(130.3deg, rgba(151, 151, 151, 0.25) 43.77%, rgba(151, 151, 151, 0.25) 43.77%)' }}>
                            <p className='text-white font-normal text-center text-2xl italic AveriaSerifLibre'>Matrimonial <br />Divorce Settlement <br />Valuations</p>
                        </div>
                        <div className="border border-white rounded-[5px] bg-[#FFFFFF35] h-[175px] flex flex-col justify-center items-center" style={{ background: 'linear-gradient(130.3deg, rgba(151, 151, 151, 0.25) 43.77%, rgba(151, 151, 151, 0.25) 43.77%)' }}>
                            <p className='text-white font-normal text-center text-2xl italic AveriaSerifLibre'>Right-To-Buy <br />Valuations</p>
                        </div>
                        <div className="border border-white rounded-[5px] bg-[#FFFFFF35] h-[175px] flex flex-col justify-center items-center" style={{ background: 'linear-gradient(130.3deg, rgba(151, 151, 151, 0.25) 43.77%, rgba(151, 151, 151, 0.25) 43.77%)' }}>
                            <p className='text-white font-normal text-center text-2xl italic AveriaSerifLibre'>Help-To-Buy <br />Valuations</p>
                        </div>
                    </div>
                    {/* <div className='flex justify-center items-center'>
                        <button className='bg-white h-12 w-36 rounded-[5px] text-custom-darkBlues italic font-bold text-lg mt-5 AveriaSerifLibre'>Know More !</button>
                    </div> */}
                </div>
            </section>

        </div>
    )
}

export default AboutUs
