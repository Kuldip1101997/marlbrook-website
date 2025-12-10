import { checkForEmptyKeys } from '@/services/InputsNullChecker';
import React, { useState } from 'react'

function ContactUs(props) {
  const [submitted, setSubmitted] = useState(false);
  const [userInfo, setUserInfo] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    writeMessage: "",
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
      phoneNumber: "",
      writeMessage: "",
      checkBox:false,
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
        <p className="text-custom-darkBlue md:text-4xl text-2xl	italic font-normal AveriaSerifLibre w-full text-center">Contact Us</p>
        <div className="border border-white rounded-[6px] md:p-5 p-3 flex flex-col justify-between items-center mt-3" style={{ background: 'radial-gradient(50% 50% at 50% 50%, #5EA1E8 0%, #0B4C90 100%)' }}>

          <div className='w-full'>
            <div className="py-5 block flex-col md:flex w-full justify-start ">
              <div className='flex flex-col justify-start items-start w-full '>

                <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5'>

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

                </div>

                <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5'>
                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Write Message</p>
                      <textarea rows={3} type="text"
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.writeMessage}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, writeMessage: text.target.value });
                        }}
                      ></textarea>
                    </div>
                    {submitted && userInfo.writeMessage === "" && (
                      <p className="text-red-700 mt-1">Write Message is required</p>
                    )}
                  </div>

                  <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-white text-base font-normal py-2'>Phone Number</p>
                      <input type='number'
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded sm:py-3 py-2 border outline-none flex  justify-center items-center "
                        value={userInfo.phoneNumber}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, phoneNumber: text.target.value });
                        }}
                      />
                    </div>
                    {submitted && userInfo.phoneNumber === "" && (
                      <p className="text-red-700 mt-1">Phone Number is required</p>
                    )}
                  </div>
                </div>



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
                {submitted && !userInfo.checkBox&& (
                  <p className="text-red-700 mt-1">Check Box is required</p>
                )}

                {/* <div className='w-full grid md:grid-cols-2 grid-cols-1 md:gap-5'>
                  {described && <div className='w-full'>
                    <div className="relative  w-full sm:pb-0 pb-1">
                      <p className='text-black text-base font-normal py-2'>Describe the reason</p>
                      <textarea
                        className="w-full pl-2  text-black  sm:text-[17px] text-sm rounded-2xl sm:py-3 py-2 border outline-custom-orange flex  justify-center items-center "
                        value={userInfo.describe}
                        onChange={(text) => {
                          setUserInfo({ ...userInfo, describe: text.target.value });
                        }}
                      ></textarea>
                    </div>
                    {submitted && userInfo.describe === "" && (
                      <p className="text-red-700 mt-1">Describe the reason is required</p>
                    )}
                  </div>}
                </div> */}

                <div className="w-full flex md:flex-row flex-col justify-center items-center pt-5 text-center gap-5">
                  <button type="button" className="text-black  sm:py-3 py-2 md:w-40 w-full rounded bg-white text-xl" onClick={submit}>SUBMIT</button>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
