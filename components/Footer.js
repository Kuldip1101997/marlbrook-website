import React, { useContext, useEffect, useState } from "react";
// import { AiOutlineInstagram, AiFillFacebook } from 'react-icons/ai'
import { MdEmail } from "react-icons/md";
import { CiFacebook, CiInstagram, CiTwitter, CiLinkedin } from "react-icons/ci";
import { useRouter } from "next/router";
import { Api } from "@/services/service";
import { checkEmail } from "@/services/InputsNullChecker";
import { cityContext } from "@/pages/_app";
import moment from "moment";
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { menuItems } from "./navbar";
import { FaSquareXTwitter } from "react-icons/fa6";


const Allservices = [
  {
    label: "Regular Cleaning",
    value: "RegularCleaning",
    id: 9,
    text: "Regular cleaning services on weekly, fortnightly or monthly Basis.",
  },
  {
    label: "End of Tenancy Cleaning",
    value: "EndofTenancy",
    id: 1,
    text: "Get your deposit back with a company that are experts in move out cleaning in London.",
  },
  {
    label: "Pre Tenancy Cleaning",
    value: "PreTenancy",
    id: 2,
    text: "Let the experts prepare your property for you to call it home.",
  },
  {
    label: "After Builders Cleaning",
    value: "AfterBuilders",
    id: 3,
    text: "Experts in removing every single dust from your home.",
  },
  {
    label: "One-off Deep Cleaning",
    value: "Deepclean",
    id: 4,
    text: "Bring up your home's cleaning standards with experts.",
  },
  {
    label: "Oven Cleaning",
    value: "OvenCleaning",
    id: 5,
    text: "We use non-caustic chemicals to avoid burning the oven external surface, worktops, cabinets or flooring.",
  },
  {
    label: "Carpet Cleaning",
    value: "CarpetCleaning",
    id: 6,
    text: "Professional carpet cleaning services in London.",
  },
  {
    label: "Upholstery Cleaning",
    value: "UpholsteryCleaning",
    id: 7,
    text: "Professional upholstery cleaning services in London.",
  },
  {
    label: "Disinfection Cleaning",
    value: "DisinfectionCleaning",
    id: 8,
    text: "ADN cleaning services are taking measurements for our safety of clients and the public.",
  },
  {
    label: "Commercial Cleaning",
    value: "CommerciaCleaning",
    id: 9,
    text: "ADN cleaning services are taking measurements for our safety of clients and the public.",
  },
];

function Footer(props) {
  const router = useRouter();
  const [services, setServices] = useState([]);
  const [email, setEmail] = useState("");
  // const [commonCity, setCommonCity] = useContext(cityContext)

  // useEffect(() => {
  //   const service = [];
  //   Allservices.forEach((element) => {
  //     const newCity = commonCity.toLowerCase().trim().replaceAll(' ', '')
  //     service.push({
  //       href: `/services/${element.value}/${newCity}`,
  //       title: element.label,
  //     });
  //   });
  //   console.log(service);
  //   setServices(service);
  //   //getServices();
  // }, []);

  const getServices = () => {
    props.loader(true);
    Api("get", `service/allservices`, "", router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setServices(res?.data?.services);
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        props.toaster({ type: "error", message: err?.message });
      }
    );
  };
  console.log(services);
  const subscribe = () => {
    if (!email) {
      return;
    }
    if (!checkEmail(email)) {
      props.toaster({ type: "error", message: "Email is invalid" });
      return;
    }
    props.loader(true);
    Api("post", `add-subscriber`, { email }, router).then(
      (res) => {
        console.log("res================>", res);
        props.loader(false);

        if (res?.status) {
          setEmail("");
          props.toaster({
            type: "success",
            message: "succesfully subscribed",
          });
          // Your email is saved successfully
        } else {
          console.log(res?.data?.message);
          props.toaster({ type: "error", message: res?.data?.message });
        }
      },
      (err) => {
        props.loader(false);
        console.log(err);
        props.toaster({ type: "error", message: err?.data?.message });
        // props.toaster({ type: "error", message: err?.message });
      }
    );
  };

  return (
    <div>
      <div className="bg-dark-blue">
        <div className="max-w-7xl md:px-10 mx-auto h-full md::py-16 py-5">

          <div className="grid md:grid-cols-4 grid-cols-1  md:pb-5">

            <div className="text-white px-3 md:px-0 flex flex-col md:justify-start justify-center md:items-start items-center">
              <img
                className="md:w-[163px] w-32 object-cover  md:pt-5 pb-5"
                src="/logo.png"
                alt=""
              />

<img
                className="md:w-[163px] w-32 object-cover  md:pt-5 pb-5"
                src="/Logo2.png"
                alt=""
              />
              <div className="flex flex-row gap-2 justify-center">
                <FaFacebookF className="h-[20px]" />
                <FaSquareXTwitter  className=" h-[20px] mx-7 " />
                <FaInstagram className=" h-[20px]" />
              </div>
            </div>

            <div className="text-white px-3 md:px-0 flex flex-col md:justify-start justify-center md:items-start items-center">
              <p className="text-white text-[15px] font-normal py-5 ">Quick Links</p>
              {menuItems?.map((item, i) => (<a key={i} className="text-white text-[15px] font-normal pb-2" href={item?.href}>{item?.title}</a>))}
            </div>

            <div className="text-white px-3 md:px-0 flex flex-col md:justify-start md:items-start justify-center items-center">
              <p className="text-white text-[15px] font-normal py-5">Addresses</p>
              <p className="text-white text-[15px] font-normal pb-2 md:text-start text-center">London, <br/>Kemp House,	<br/>152-160 City Road,	<br/>London, EC1V 2NX.</p>
              {/* <p className="text-white text-[15px] font-normal pb-2 md:text-start text-center">Braintree, <br/>123 Marlborough Road, <br/>Brainetree, Essex, CM7 9LU.</p> */}
            </div>

            <div className="text-white px-3 md:px-0 flex flex-col md:justify-start justify-center md:items-start items-center">
              <p className="text-white text-[15px] font-normal py-5 w-full md:text-start text-center">Contact Us</p>
              <div className="flex flex-col justify-center items-center">
                <p className="text-white text-[15px] font-normal pb-2 w-full md:text-start text-center">Whats app - <a href={`https://wa.me/07507984371`} target="_ blank">07507984371</a></p>
                <p className="text-white text-[15px] font-normal pb-2 w-full md:text-start text-center">Phone number - <a href="tel:02039001494">02039001494</a></p>
                <p className="text-white text-[15px] font-normal pb-2 w-full md:text-start text-center">E-mail - <a href="mailto:chuks@marlbrooksurveyors.co.uk">chuks@marlbrooksurveyors.co.uk</a></p>
                <a className="text-white text-[15px] font-normal pb-2 w-full md:text-start text-center" href="mailto:CO@marlbrooks.com">CO@marlbrooks.com</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="bg-black py-5 px-3">
        <div className="border-t-[1px] max-w-7xl mx-auto h-full">
          <p className=" text-custom-gray text-lg font-normal text-center pt-5 inter">
            © Removal Services London © {moment().format('YYYY')}. All rights reserved
          </p>
        </div>
      </div> */}
    </div>
  );
}

export default Footer;
