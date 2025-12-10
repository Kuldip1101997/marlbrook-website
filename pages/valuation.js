import React,{useState} from 'react'
import Carouse from '@/components/Carouse'
import Faqs from '@/components/Faqs'

function Valuation() {
  const [step, setStep] = useState(0)

  return (
    <div className="bg-white w-full md:pt-24 pt-[85px]">
    <section className="bg-white w-full relative flex flex-col justify-center items-center">
      <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
        <div className="grid md:grid-cols-3 grid-cols-1 w-full md:gap-5">
          <div className='w-full relative'>
            <div className='bg-custom-darkBlues w-full md:p-10 p-5 sticky top-0'>
              <p className='text-white md:text-xl text-lg font-bold border-b border-white w-full text-center md:pb-5 pb-2'>Valuations</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 1 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(1)}>Market Valuations</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 2 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(2)}>Retrospective Valuations</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 3 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(3)}>Probate & Inheritance Tax Valuations</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 4 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(4)}>Capital Gains Tax Valuations</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 5 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(5)}>Matrimonial Divorce Settlement Valuations</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 6 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(6)}>Right-To-Buy Valuations</p>
              <p className={`md:text-xl text-lg border-b border-white w-full text-center md:py-5 py-2 cursor-pointer	${step === 7 ? 'text-white font-bold ' : 'text-gray-400 font-normal'}`} onClick={() => setStep(7)}>Help-To-Buy Valuations</p>
            </div>
          </div>

          {step === 0 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Valuations</p>
            <p className='text-black font-normal md:text-xl	text-lg AveriaSansLibre md:pt-5'>Valuation Report - What is it?</p>
            <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>Whether you are purchasing or investing in a property, need a valuation for legal reasons or are unsure of the value of your home or property assets, you may need a Valuation Report. By appointing a qualified and experienced Chartered Surveyor who is also a Registered Valuer, you are more likely to obtain an accurate and reliable valuation which depending on the specific purpose, will be most credible when dealing with third parties. Marlbrooks Chartered Surveyors can act both for individual clients or on a jointly appointed basis if required.</p>
            <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>All valuation reports include a professional value of the property and ensures that this is in line with the current market. The reports also identify any serious defects with the property and establish the re-instatement value for insurance purposes.</p>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-5 pt-5'>General Valuation Summary</p>
            <ui className='ml-5 md:pt-5'>
              <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>The valuation is provided by a Chartered Surveyor who is also a Registered Valuer.</li>
              <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>It involves a site visit.</li>
              <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>The property is measured and photographed.</li>
              <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Detailed research on comparable evidence is undertaken as required.</li>
              <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>A detailed written report is provided.</li>
              <li className='list-disc list-inside text-black font-normal md:text-lg text-base AveriaSansLibre m-0'>Post valuation support is provided by phone and email.</li>
            </ui>
          </div>}

          {step === 1 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Market Valuations</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>A market valuation, otherwise known as an RICS Property Valuation, is an estimate of a property’s true value in the current market. Marlbrooks’s RICS Registered Valuers perform an inspection of the entire property while adhering to strict guidelines to calculate an accurate figure.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>These valuation reports briefly detail a property’s overall condition and describe its size and location.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>Unlike an RICS Home Surveys Level 3 or Level report, Valuation reports do not explain defects or provide a cost estimate for any required repairs. Contact us if you require an in-depth report on a property’s condition.</p>
          </div>}

          {step === 2 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Retrospective Valuations</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>Sometimes it may be essential to determine the opinion of the value of a property at a specific historical date based on market conditions and comparable evidence that reflect those available at the requested retrospective valuation date. There can be many reasons why a client may require a retrospective valuation. Some of these include Inheritance Tax/Probate, Capital Gains Tax and Right to Buy.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>Appointing a qualified and Registered Chartered Surveyor and Registered Valuer is crucial to these valuations and Marlbrooks Chartered Surveyors’ experience, local knowledge, expertise and valuation resources can provide an accurate retrospective valuation for all types of residential properties.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>Please call us to discuss your requirements in more details as the desired retrospective date will determine if we take on this instruction or not.</p>
          </div>}

          {step === 3 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Probate & Inheritance Tax Valuations</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>A probate valuation is required to distribute a deceased’s estate to its legal beneficiaries. Beneficiaries may need to pay inheritance tax if the estate’s value is over the threshold limit. Gains from any property’s sale are subject to capital gains taxation laws, but the amount you owe should be based on the estate’s value at the time of the benefactor’s passing.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>Marlbrooks Chartered Surveyors comply with stringent guidelines to provide accurate inheritance tax, probate, and capital gains tax valuations.</p>
          </div>}

          {step === 4 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Capital Gains Tax Valuations</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>When a property owner sells or disposes of a property asset which has seen an increase in value since its acquisition capital gains tax becomes due and need to be paid. This is simply calculated on the gains in value.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>Capital gains tax is payable regardless if the property is sold, traded, or gifted to someone else. The amount payable is also dependent on the seller’s taxable income, the gain, and any entitled income tax reliefs. Sellers may still need to pay capital gains tax on property assets sold at a loss if their total taxable gains for the year exceed their tax-free allowance. Contact Marlbrooks Chartered Surveyors for more information.</p>
          </div>}

          {step === 5 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Matrimonial Divorce Settlement Valuations</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>An impartial matrimonial/divorce valuation is required if the parties involved cannot agree on how to divide up their assets fairly. A valuation from Marlbrooks Chartered Surveyors’ RICS Registered Valuer will assist a judge in deciding how to distribute the parties assets in accordance with the law.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>In most cases, the parties to a divorce jointly hire an RICS Registered Valuer to get an accurate property valuation, though valuers can also work for one/single party provided they remain impartial.</p>
          </div>}

          {step === 6 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Right-To-Buy Valuations</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>The Right-To-Buy Scheme enables council or housing association tenants to purchase their home at a significant discount. The level of discount will usually depend on the length of time a tenant has lived in the property, along with other factors, and the discounts can typically range between 35% – 70%.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>When tenants make an offer to buy their property from their landlord their offer may be rejected, or a counteroffer may be made by the landlord. To verify the accuracy a landlord’s offer or counter offer it is essential for tenants to commission their own independent valuation of the property to support their negotiating position. If you want to check the accuracy of your landlord’s valuation, you can contact Marlbrooks Chartered Surveyors for an independent Right-To-Buy valuation.</p>
          </div>}

          {step === 7 && <div className='col-span-2 w-full'>
            <p className='text-custom-darkBlue md:text-4xl	text-2xl font-normal italic	AveriaSerifLibre md:pt-0 pt-5'>Help-To-Buy Valuations</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>The Help-To-Buy Scheme enables the client to purchase their home with the government scheme whereby the government lends the buyer 20% of the value of the home which will be repaid when they sell or choose to redeem the loan.</p>
            <p className='text-black font-normal md:text-lg text-base AveriaSansLibre md:pt-5 pt-2'>When the client wishes to redeem the loan or sell the property, the help-to-buy company seeks to ascertain the value of the property through an independent valuer so that the amount to be redeemed is ascertained, you can contact Marlbrooks Chartered Surveyors for an independent Help-To-Buy valuation.</p>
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

export default Valuation
