import React,{useState} from 'react'
import ListItemButton from "@mui/material/ListItemButton";
import { IoIosArrowDown } from "react-icons/io";
import Collapse from "@mui/material/Collapse";
import { useRouter } from "next/router";

function Faqs() {
    const router = useRouter();
    const [questionsOpen,setQuestionOpen]=useState(false)
    const [FAQ, setFAQ] = useState([
        {
          question: "When should I book my Valuation or Survey?",
          answer: "If you are in the process of purchasing a property then it is strongly recommended that you instruct/book your RICS Home Survey Level 1,2 or 3 surveys or Valuations as soon as your offer on the property is accepted. Building Surveys for structural issues in a property you already own should be carried out shortly after the potential defect has come to your attention."
        },
        {
          question: "Is a Mortgage Valuation a Survey?",
          answer: "No. A mortgage valuation which is often referred to as a survey is a brief inspection of the property undertaken by a Surveyor/Valuer solely for the benefit of the lenders/bank/mortgage provider and not the home buyer and is purely to confirm the market value of the property as a security for the loan/mortgage."
        },
        {
          question: "Do Level 2 and Level 3 Surveys come with a Valuation?",
          answer: "Both the RICS Home Surveys Level 2 and Level surveys can include a valuation if requested, usually at an additional charge or you can opt to have either survey without a valuation element. Not having a valuation in either report will not impact on the quality or content of these reports except there will be no value provided for the subject property."
        },
        {
          question: "Should I get an RICS Home Survey Level 3?",
          answer: "RICS Home Survey Level 3 are typically required when the subject property is of large construction, is dated (85+ years or pre-dates the 1900s) and already shows signs of significant defect. Level 3 Surveys will also be recommended when the property in question has had an extensive extension or conversion work done more than 15-20 years or so ago."
        },
        {
          question: "What will I get?",
          answer: "A Survey undertaken by Marlbrooks Chartered Surveyors will highlight potential problems in the property that may need urgent attention. This ensures that you avoid expensive surprises and are provided with peace of mind. It also aims to highlight issues that may affect the property value. This information enables you to obtain quotes for remedial works, ask the seller to fix the issues or even negotiate a better price for the property."
        },
        {
          question: "Who will undertake my Survey?",
          answer: "All of our Surveys are undertaken by RICS (Royal Institution of Chartered Surveyors) qualified Chartered Surveyors."
        },
        {
          question: "Will my survey be carried out by an RICS Surveyor?",
          answer: "Yes, all of our surveyors are RICS-Accredited Surveyors and Registered Valuers and have many years of experience undertaking property surveys, valuations, and inspections."
        },
        {
          question: "What is RICS?",
          answer: "The Royal Institution of Chartered Surveyors (RICS) is a professional organisation that establishes and enforces standards for valuing, surveying, operating, and developing assorted types of property in the UK. The organisation’s roster consists of 134,000 accredited professionals in over 140 countries. In the UK only an RICS Registered Valuer can provide an official market value for a property."
        },
        {
          question: "Where is my Surveyor coming from?",
          answer: "Usually, Marlbrooks Chartered Surveyors’ surveyor will be travelling from within a 25 miles radius of the subject property so will have local knowledge. For properties in remote locations the surveyor may have to travel further."
        },
        {
          question: "How long does it take to get my Survey Report back?",
          answer: "Marlbrooks Chartered Surveyors aim to attend and inspect the property as soon as possible following full instruction and payment subject to access. We also aim to complete and return all surveys reports within 5 – 7 working days of the initial inspection depending on the complexity of the subject property. We also offer an express service for an additional charge of £150.00 if required sooner."
        },
        {
          question: "How will I receive my Report?",
          answer: "Marlbrooks Chartered Surveyors operates a paperless policy management which means less paper and printing and in turn, less waste, and less harm to the environment. As a result of this policy all our Reports will be issued to clients in a PDF format via email only."
        },
        {
          question: "Will Marlbrooks arrange access to the property for my Survey?",
          answer: "Once payment is received, Marlbrooks Chartered Surveyors will get in touch with the agent/vendor on your behalf and arrange access to the property for the inspection. Clients will be required to provide Marlbrooks Chartered Surveyors with all the relevant access/agent/vendor contact details beforehand."
        },
        {
          question: "Can I leave a property key with a neighbour or the agent?",
          answer: "Yes, this is a common practice. Please make this arrangement directly with us when arranging the appointment."
        },
        {
          question: "Can I have a discussion with my surveyor about their findings following the inspection?",
          answer: "All of our Surveyors are more than happy to give you a call and discuss any findings from the inspection prior to issuing the final report. Just request this with us if required."
        },
        {
          question: "Do you carry out Retrospective Valuations?",
          answer: "Yes. At Marlbrooks Chartered Surveyors, we carry out retrospective valuations though this will depend on the retrospective date required. We can carry out private valuations tailored to a variety of purposes including Capital Gains Tax, Matrimonial, Probates and more."
        },
        {
          question: "When do I have to make payment for my Survey or Valuation?",
          answer: "For all our instructions, Marlbrooks Chartered Surveyors insist that payment is processed in full before the Survey or Valuation goes ahead."
        },
        {
          question: "For all our instructions, Marlbrooks Chartered Surveyors insist that payment is processed in full before the Survey or Valuation goes ahead.",
          answer: "Payment to Marlbrooks Chartered Surveyors for all services are to be made by direct bank transfer."
        },
        // {
        //   question:"What happens if I change my mind about the property I want to purchase and wish to cancel my Survey/Valuation?",
        //   answer:"You may cancel your Survey/Valuation. In such cases our Cancelation Policy will apply as follows: If you have ordered a Survey/Valuation to be provided and it is carried out during the 14-day cooling-off period you will not be entitled to a refund for service(s) already provided to you which have taken place before the date of cancellation. Our cancellation policy is relevant within as well as outside the 14-day cooling-off period and is:"
        // }
        ,
      ]);

      const handleClick = (item) => {
        item.active = !item.active
        setFAQ([...FAQ]);
      };

    return (
        <div>
            <section style={{ background: 'radial-gradient(50% 50% at 50% 50%, #5EA1E8 0%, #0B4C90 100%)' }}>
                <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
                    <p className="text-white md:text-4xl text-2xl	italic font-normal AveriaSerifLibre w-full text-center">FAQ</p>
                    <div className="w-full pt-5">

                        {FAQ && FAQ?.slice(0,4).map((item, idx) => (
                            <div className="mt-1 w-full shadow-2xl " key={idx}>
                                <div className="border border-white rounded-[6px] md:p-5 p-3 flex flex-col justify-between items-center mt-3 bg-[#ffffff20]">
                                    <ListItemButton
                                        onClick={() => { handleClick(item) }}
                                        className="flex justify-between w-full">
                                        <p className="text-white md:text-2xl text-base italic font-normal AveriaSerifLibre">{item?.question}</p>
                                        {item?.active ? (
                                            <IoIosArrowDown className="text-white text-xl rotate-180" />
                                        ) : (
                                            <IoIosArrowDown className="text-white text-xl" />
                                        )}
                                    </ListItemButton>


                                    <Collapse in={item?.active} timeout="auto" unmountOnExit className='w-full'>
                                        <div className="border-cust-lightblue border rounded-lg p-5 w-full">
                                            <p className="text-white md:text-2xl text-base italic font-normal max-w-max AveriaSerifLibre">
                                                {item?.answer}
                                            </p>
                                        </div>
                                    </Collapse>

                                </div>
                            </div>
                        ))}

                        {/* <div className="border border-white rounded-[6px] md:p-5 p-3 flex flex-col justify-between items-center mt-5 bg-[#ffffff20]">
                            <ListItemButton
                                onClick={() => { setQuestionOpen(!questionsOpen) }}
                                className="flex justify-between w-full">
                                <p className="text-white md:text-2xl text-base italic font-normal AveriaSerifLibre">What happens if I change my mind about the property I want to purchase and wish to cancel my Survey/Valuation?</p>
                                {questionsOpen ? (
                                    <IoIosArrowDown className="text-white text-xl rotate-180" />
                                ) : (
                                    <IoIosArrowDown className="text-white text-xl" />
                                )}
                            </ListItemButton>

                            <Collapse in={questionsOpen} timeout="auto" unmountOnExit>
                                <div className="border-cust-lightblue border rounded-lg p-5">
                                    <p className="text-white md:text-2xl text-base italic font-normal max-w-max AveriaSerifLibre">
                                        You may cancel your Survey/Valuation. In such cases our Cancelation Policy will apply as follows: If you have ordered a Survey/Valuation to be provided and it is carried out during the 14-day cooling-off period you will not be entitled to a refund for service(s) already provided to you which have taken place before the date of cancellation. Our cancellation policy is relevant within as well as outside the 14-day cooling-off period and is:
                                    </p>
                                    <p className="text-white md:text-2xl text-base italic font-normal max-w-max AveriaSerifLibrev pt-2">
                                        (a) If you cancel within 5 working days prior to the Survey/Valuation date, there will be an administration fee of £99.
                                    </p>
                                    <p className="text-white md:text-2xl text-base italic font-normal max-w-max AveriaSerifLibre pt-2">
                                        (b) If you cancel on the day of the Survey/Valuation, full charges will apply.
                                    </p>
                                    <p className="text-white md:text-2xl text-base italic font-normal max-w-max AveriaSerifLibre pt-2">
                                        (c) All cancellation must be notified in writing at least 5 working days prior to the Survey/Valuation appointment otherwise charges in a) or b) above will apply.
                                    </p>
                                    <p className="text-white md:text-2xl text-base italic font-normal max-w-max AveriaSerifLibre pt-2">
                                        If you have purchased our ‘Cancellation Policy Premium’ (billed at £20) with your Survey/Valuation a) is not applicable and you will only be charged the £20 fee for the cancellation, however b) is still applicable and all cancellations must be in writing by 5.00pm the working day prior to the inspection appointment, otherwise the full fee applies.
                                    </p>
                                    <p className="text-white md:text-2xl text-base italic font-normal max-w-max AveriaSerifLibre pt-2">
                                        If you cancel 5 working days prior to the Survey appointment but still wish to instruct us on another Survey/Valuation we will be happy to credit the value of the payment received towards your next Survey/Valuation with us (please note that you may be due a refund or asked to pay any difference in the value of the initial cancelled Survey/Valuation and the new Survey/Valuation).
                                    </p>
                                </div>
                            </Collapse>
                        </div> */}

<div className='flex justify-center items-center'>
                        <button className='bg-white h-12 w-36 rounded-[5px] text-custom-darkBlues italic font-bold text-lg mt-5 AveriaSerifLibre'  onClick={() => { router.push("/faqs"); }}>See More</button>
                    </div>
                    </div>

                   
                </div>
            </section>
        </div>
    )
}

export default Faqs
