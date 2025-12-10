import { checkForEmptyKeys } from '@/services/InputsNullChecker';
import React, { useState } from 'react'

const Price=[
'£100,001 - £150,000',
'£150,001 - £200,000',
'£200,001 - £300,000',
'£300,001 - £400,000',
'£400,001 - £500,000',
'£500,001 - £600,000',
'£600,001 - £700,000',
'£700,001 - £800,000',
'£800,001 - £900,000',
'£900,001 - £1,000,000',
'£1,000,001 - £1,250,000',
'£1,250,001 - £1,500,000',
'£1,750,001 - £2,000,000',
'over 2 million',
]

const surveyType=[
  'Standard Property Valuation',
  'RICS Level 1 Survey',
  'RICS Level 2 Survey',
  'RICS Level 2 Survey with Valuation',
  'RICS Level 3 Survey',
  ]

const serviceArea = [
  'Leads Area',
  'London Area'
]

function GetAQuote(props) {
  const [submitted, setSubmitted] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    phone: "",
    postcode: "",
    aboutus:'',
    serveytype:'',
    areas:'',
    price:'',
  age:'',
    address:'',
    checkBox: false,
  });
  const [described, setDescribed] = useState(false);

  const submit = () => {
    let { anyEmptyInputs } = checkForEmptyKeys(userInfo);
    if (anyEmptyInputs.length > 0) {
      setSubmitted(true);
      return;
    }

    props.toaster({
      type: "success",
      message: "succesfully saved",
    });

    setUserInfo({
      name: "",
      email: "",
      phone: "",
      postcode: "",
      aboutus:'',
      serveytype:'',
      areas:'',
      price:'',
    age:'',
      address:'',
      checkBox: false,
    });
    setSubmitted(false);
    return
    props.loader(true);
    const data = new FormData();
    data.append('fullName', userInfo.name);
    data.append('email', userInfo.email.toLowerCase());
    data.append('phone', userInfo.phoneNumber);
    data.append('message', userInfo.writeMessage,);

    ApiFormData("post", "becomecleaner", data, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setUserInfo({
            name: "",
            surname: "",
            city: "",
            address: "",
            email: "",
          });
          props.toaster({ type: "success", message: 'THANK YOU FOR SUBMITTING YOUR APPLICATION!' });
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
      }
    );
  };

  return (
    <div className="bg-white w-full md:pt-24 pt-[92px]">
      <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
        <p className="text-custom-darkBlue md:text-4xl text-2xl	italic font-normal AveriaSerifLibre w-full text-center">Request a Quote</p>
        <p className='text-custom-darkBlue md:text-2xl text-xl	italic font-normal AveriaSerifLibre w-full" md:pt-5'>Request a complimentary, fully automated Quote with no obligations attached.</p>
        <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>Marlbrook Surveyors will not use your details to contact you regarding your inquiry.

        </p>
        <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>The only circumstance in which we may reach out to you using the information you provided is if you have received a system-generated Quote that is higher than an alternative Quote available due to an ongoing promotion we might be running at that time. In such instances, we may send you a single email to inform you of a more affordable Quote option.</p>
        <div className="border border-white rounded-[6px] md:p-5 p-3 flex flex-col justify-between items-center mt-10" style={{ background: 'radial-gradient(50% 50% at 50% 50%, #5EA1E8 0%, #0B4C90 100%)' }}>

          <div className='w-full'>
            <div className="py-5 block flex-col md:flex w-full justify-start ">
              <div className='flex flex-col justify-start items-start w-full '>

                <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5 gap-y-0'>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Name</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.name}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, name: text.target.value });
                        }}
                      />
                    </div>
                    {submitted && userInfo.name === "" && (
                      <p className="text-red-700 mt-1">Name is required</p>
                    )}
                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Email</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.email}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, email: text.target.value });
                        }}
                      />
                    </div>
                    {submitted && userInfo.email === "" && (
                      <p className="text-red-700 mt-1">Email is required</p>
                    )}
                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Phone Number</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.phone}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, phone: text.target.value });
                        }}
                      />
                    </div>
                    {submitted && userInfo.phon === "" && (
                      <p className="text-red-700 mt-1">Phone Number is required</p>
                    )}
                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Where did you hear about us</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.aboutus}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, aboutus: text.target.value });
                        }}
                      />
                    </div>

                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Select a Survey Type</p>
                      <select className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.serveytype}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, serveytype: text.target.value });
                        }}>
                        <option value=''>Select Survey Type</option>
                      {surveyType.map(item=>( <option key={item} value={item}>{item}</option>)) }
                      </select>

                    </div>

                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Marlbrook Service Areas</p>
                      <select className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.areas}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, areas: text.target.value });
                        }}>
                        <option value=''>Select Service Areas</option>
                        {serviceArea.map(item=>( <option key={item} value={item}>{item}</option>)) }
                      </select>

                    </div>

                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Price Band</p>
                      <select className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.price}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, price: text.target.value });
                        }}>
                           <option value=''>Select Price</option>
                      {Price.map(item=>(<option key={item} value={item}>{item}</option>))  }
                      </select>

                    </div>

                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Estimated Property Age (if you know this)</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.age}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, age: text.target.value });
                        }}
                      />
                    </div>

                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Property Post Code</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.postcode}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, postcode: text.target.value });
                        }}
                      />
                    </div>

                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Full Address</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.address}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, address: text.target.value });
                        }}
                      />
                    </div>

                  </div>

                  {/* <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Promo Code</p>
                      <input type='text'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.promocode}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, promocode: text.target.value });
                        }}
                      />
                    </div>

                  </div> */}

                  <div className='w-full flex items-center'>
                    <div className='flex justify-start items-center pt-5'>
                      <input type='checkbox'
                        checked={userInfo.checkBox}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, checkBox: text.target.checked });
                          console.log(text)
                        }}
                      />
                      <p className='text-white text-sm font-normal pl-2'>I accept the privacy and terms.</p>
                    </div>
                    {submitted && !userInfo.checkBox && (
                      <p className="text-red-700 mt-1">Check Box is required</p>
                    )}
                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>
        <div>
          <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'><span className='font-bold'>Terms of Quote: </span>Please note that all our Quotes remain valid for 30 days only from the date of the Quote. All Quotes are subject to Booking availability at all times.

          </p>
          <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>Our system generates Quotes automatically, and they will be sent directly to your inbox instantly. <i>Please note that Quotes may take a few minutes to arrive depending on your email provider.</i>

          </p>
          <p className='text-black font-normal md:text-lg text-base	AveriaSansLibre md:pt-5 pt-2'>Please check your <span className='font-bold'>{`'Inbox'`}</span> including your <span className='font-bold'>{`'Social'`}</span> and <span className='font-bold'>{`'Promotions'`}</span> mailbox (depending on your email provider) as well as your <span className='font-bold'>{`'Junk/Spam'`}</span> account for our email Quote.

          </p>
        </div>
        <div className="w-full flex md:flex-row flex-col justify-center items-center pt-5 text-center gap-5" >
          <button type="button" className="text-white  sm:py-3 py-2 max-w-max w-full px-5 rounded" style={{ background: 'radial-gradient(50% 50% at 50% 50%, #5EA1E8 0%, #0B4C90 100%)' }} onClick={submit}>SUBMIT YOUR REQUEST</button>
        </div>
      </div>
    </div>
  )
}

export default GetAQuote
