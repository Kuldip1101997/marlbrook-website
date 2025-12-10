import Carouse from '@/components/Carouse'
import Faqs from '@/components/Faqs'
import React, { useState } from 'react'

function Surveys() {
  const [step, setStep] = useState(0)
  
  return (
    <div className="bg-white w-full md:pt-24 pt-[85px]">
      <section className="bg-white w-full relative flex flex-col justify-center items-center">
        <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
          <div className="grid md:grid-cols-3 grid-cols-1 w-full md:gap-5">
            <div className='w-full relative'>
              <div className='bg-custom-darkBlues w-full md:p-10 p-5 sticky top-0'>
                <p className='text-white md:text-xl text-lg font-bold border-b border-white w-full text-center md:pb-5 pb-2'>Surveys</p>
                <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 1 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(1)}>RICS Home Survey Level 1</p>
                <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 2 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(2)}>RICS Home Survey Level 2</p>
                <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 3 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(3)}>RICS Home Survey Level 3</p>
              </div>
            </div>
            {step === 0 && <div className='col-span-2 w-full'>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>SURVEYS</p>
              <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5'>Buying a home or property is a huge commitment. At Marlbrooks Chartered Surveyors, we are committed to helping our clients make the right decision.</p>
              <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>{`We offer a range of property Survey services to suit your needs. Whether you’re a first timer or an experienced buyer or investor our Surveyors can help you save money through assessing a property’s condition and helping you decide whether it is a safe investment as well as giving you the information required to secure a fair price during negotiations.`}</p>
              <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>Our Surveys will help you avoid costly unforeseen surprises. With clear advice and simple to follow recommendations, our Survey Reports offer peace of mind on your property purchases.</p>
            </div>}

            {step === 1 && <div className='col-span-2 w-full'>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>RICS Home Survey Level 1 - What is it?</p>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>A high quality RICS approved report carried out by one of Marlbrooks’s RICS accredited local Surveyors. The RICS Home Survey Level 1 (formerly known as a ‘Condition Report’) provides an insight into the condition of the property, highlighting issues that should be identified before you buy or sell a residential property.</p>
              <ui className='ml-5 md:pt-5'>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>An inspection of the condition of the property.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Confirms the structure and fabric of various elements in the property.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Highlights any potential defects or issues the property may present ahead of the sale.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Legal issues that need to be addressed before completing your conveyancing and information on location, local environment and the recorded energy efficiency.</li>
              </ui>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-5 pt-2'>Is this the right Survey for me?</p>
              <ui className='ml-5'>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Particularly suited to new build properties or those under 80 years old.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A conventional house, flat or bungalow.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A property in reasonable condition.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Built from traditional common building materials.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Known maintenance history.</li>
              </ui>
            </div>}

            {step === 2 && <div className='col-span-2 w-full'>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>RICS Home Survey Level 2 - What is it?</p>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>A high quality RICS approved Survey carried out by one of Marlbrooks’s RICS accredited local Surveyors. The RICS Home Survey Level 2 which was formerly known as an <span className='font-bold'>{`‘RICS HomeBuyer Survey’`}</span> is an informative, reliable, and cost-effective report providing clear and concise advice regarding any serious problems or specific risks a property may have. The RICS Level 2 Surveys is suitable for simple, traditional properties that appear in reasonable condition and can include an opinion of market value. It identifies what the Surveyor considers to be the most important issues and applies a condition rating to the defects identified.</p>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>People buying or investing in standard types of properties such as houses, or flats often feel that the cost of a report is just another expense on top of all the others. The Level 2 Survey seeks to address this issue by providing buyers and investors with useful information at a reasonable cost.</p>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>An RICS Level 2 Survey will entail a non-invasive inspection of the property and its elements and will highlight any concerns regarding its structure that may require further attentions. These will be allocated a condition rating which is done in a colour- coded, traffic light system with three distinct variants as follows:</p>
              <ui className='ml-5'>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'><span className='font-bold'>Condition Rating 1 </span>- Routine maintenance only</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'><span className='font-bold'>Condition Rating 2 </span>- Non-critical repairs required.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'><span className='font-bold'>Condition Rating 3 </span>- Critical repairs required.</li>
              </ui>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>The RICS Home Survey Level 2 is available in two versions:</p>
              <ui className='ml-5'>
                <li className='list-decimal list-inside text-black font-bold md:text-lg text-base AveriaSansLibre m-0'>RICS Home Survey Level 2 - Survey Only.</li>
                <li className='list-decimal list-inside text-black font-bold md:text-lg text-base AveriaSansLibre m-0'>RICS Home Survey Level 2 with Valuation.</li>
              </ui>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>As the names suggest the only difference between these two versions is that the first version provides a <span className='font-bold'>‘survey only’</span> of the subject property while the second version provides both a <span className='font-bold'>‘survey and valuation’</span> of the subject property. Choosing between both versions is entirely dependent on what level of information is required on a subject property and is wholly driven by a client’s personal requirements. For more information on the details of each survey type see our <span className='font-bold'>‘Document Downloads’</span> section.</p>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-5 pt-2'>RICS Home Survey Level 2 Summary</p>
              <ui className='ml-5'>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A thorough visual inspection of the interior and exterior of the property.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A valuation of the property to determine its market value*. (Please note that the valuation contained in the report is not suitable for mortgage purposes).</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>An insurance reinstatement figure for the property*.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A list of issues that our Surveyor considers may affect the value of the property*.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Advice on repairs and ongoing maintenance.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>An overview of the condition of the services based on a visual inspection.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Issues that need to be investigated to prevent serious damage or dangerous conditions.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Legal issues that need to be addressed before completing your conveyancing and information on location, local environment and the recorded energy efficiency.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A highly informative report on the construction of the property or defects identified.</li>
              </ui>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>*Only available with <span className='font-bold'>Level 2 Survey with Valuation</span></p>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-5 pt-2'>Is this the right Survey for me?</p>
              <ui className='ml-5'>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Particularly suited to properties built after 1900.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A conventional house, flat or bungalow.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A property in reasonable condition.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Built from traditional common building materials.</li>
              </ui>
            </div>}

            {step === 3 && <div className='col-span-2 w-full'>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>RICS Home Survey Level 3 - What is it?</p>
              <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>A high quality RICS approved Survey carried out by one of Marlbrooks’s RICS accredited local Surveyors. An RICS Home Survey Level 3 (formerly known as a ‘Building Survey’) is a detailed inspection of each of the external and internal elements of a property, as far as they are accessible. Once the inspection is completed a comprehensive written report is provided to you that include photographs of particular issues of concern as well as advice on what to do next. The RICS Home Survey Level 3 is the most in-depth property survey Marlbrooks Chartered Surveyors offer.</p>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-5 pt-2'>Building Survey Summary</p>
              <ui className='ml-5'>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A more extensive interior and exterior inspection than the RICS Home Survey Level 2.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A description of visible defects and potential problems caused by hidden flaws.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>An outline of repair options and the likely consequences of inactivity.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Advice for your legal advisers and details of serious risks and dangerous conditions.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A high quality RICS approved Survey carried out by one of our RICS accredited local Surveyors.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Advice regarding the energy efficiency of the building.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>It can be tailored to suit individual requirements.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>It identifies short and long term repairs.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>It is suitable for all types of residential property.</li>
              </ui>
              <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-5 pt-2'>Is this the right Survey for me?</p>
              <ui className='ml-5'>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Particularly suited to properties built before 1900.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A large, older or run-down property.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>An unusual, altered or non-traditional property.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Listed buildings or properties within a conservation area.</li>
                <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>If you are planning major renovations.</li>
              </ui>
            </div>}
          </div>
        </div>
      </section>

    
      <section>
        <Faqs/>
      </section>

      <section>
        <Carouse/>
      </section>

    </div>
  )
}

export default Surveys
