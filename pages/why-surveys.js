import React,{useState} from 'react'
import Carouse from '@/components/Carouse'
import Faqs from '@/components/Faqs'

function WhySurveys() {
  const [step, setStep] = useState(0)

  return (
    <div className="bg-white w-full md:pt-24 pt-[85px]">
    <section className="bg-white w-full relative flex flex-col justify-center items-center">
      <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
        <div className="grid md:grid-cols-3 grid-cols-1 w-full md:gap-5">
          <div className='w-full relative'>
            <div className='bg-custom-darkBlues w-full md:p-10 p-5 sticky top-0'>
              <p className='text-white md:text-xl text-lg font-bold border-b border-white w-full text-center md:pb-5 pb-2'>Why you need a survey</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 1 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(1)}>What is the difference between a Mortgage Valuation and a Survey?</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 2 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(2)}>What Survey should I choose?</p>
            </div>
          </div>

          {step === 0 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Why you need a survey</p>
            <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>Buying a home or property is one of the biggest decisions most people will ever make and yet many buyers are doing so blind. The consequences of not carrying out a property survey can be disastrous.</p>
            <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>Your new home could have hidden flaws which could result in a lot of additional expense, hassle, and stress. Research conducted by the RICS, shows that “on average home buyers spend £5,750 on repair bills once they have moved into their new home”. To be an intelligent home buyer, it is imperative to have a survey conducted to advise you of significant defects and associated expenses to allow you to make an informed decision on your prospective purchase.</p>
            <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>A home survey report will provide you with much more information on the state of the property and any work that will need to be carried out. If major defects are uncovered in your survey, you may even think again about your purchase, or you could be in a position to renegotiate the price.</p>
            <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>At Marlbrooks Chartered Surveyors, we are all members of RICS and combine wide- ranging experience and expertise of your local area. Our Surveyors deliver the most trusted property reports available, providing you with peace of mind by eliminating a minefield of possible complications and insecurities.</p>
          </div>}

          {step === 1 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>What is the difference between a Mortgage Valuation and a Survey?</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>When buying a home or property you should never rely solely on a mortgage valuation. It is extremely common for people to confuse the valuation report undertaken by the lender’s Surveyor with a Survey. It is important to remember the mortgage valuation report is prepared for your lender and not for you. At most it will give you a few lines of general advice on your property.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>The main purpose of a mortgage valuation is to confirm the mortgage offer of the lender and briefly identify defects that affect the property as a security for the mortgage loan. On many occasions, lenders do not provide you with a copy of the mortgage valuation report, ultimately, leaving you with no information about the value or condition of your prospective property.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>Conclusively, as the buyer it is vital that you do not rely exclusively on a mortgage valuation to aid your decision of whether to proceed with your property purchase. Marlbrooks Chartered Surveyors always work wholly on your behalf for your best interest ensuring you receive independent and experienced advice on your prospective property.</p>
          </div>}

          {step === 2 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>What Survey should I choose?</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>At Marlbrooks Chartered Surveyors, we offer RICS Home Surveys Level 1 (formerly Condition Report), Level 2 (formerly HomeBuyer Survey) and Level 3 (formerly Building Survey). The type of Survey that will be most appropriate for your prospective property will depend on a number of factors, such as age, construction type and structural condition of the property.</p>
            {/* <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>To find out more about the Surveys we offer click on the links below:</p> */}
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

export default WhySurveys
