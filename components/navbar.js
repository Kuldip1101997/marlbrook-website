import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { TiArrowSortedDown, TiArrowSortedUp } from "react-icons/ti";
import { Api, ConstantsUrl } from "@/services/service";
import axios from "axios";
import { IoCall } from "react-icons/io5";
import { useContext } from "react";
import { Context, cityContext } from "@/pages/_app";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import Swal from "sweetalert2";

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

export const menuItems = [
  {
    href: `/`,
    title: "Home",
    sub: false,
  },
  {
    href: "/about-us",
    title: "About us",
    sub: false,
  },
  {
    href: "/valuation",
    title: "Valuation",
    sub: false,
  },
  // {
  //   title: "Services",
  //   sub: true,
  //   list: services,
  // },
  {
    href: "/surveys",
    title: "Surveys",
    sub: false,
  },
  {
    href: "/why-surveys",
    title: "Why you need surveys",
    sub: false,
  },
  // {
  //   href: "/area-coverage",
  //   title: "Area Coverage",
  //   sub: false,
  // },
  {
    href: "/faqs",
    title: "Faqs",
    sub: false,
  },
  {
    href: "/contact-us",
    title: "Contact us",
    sub: false,
  },
  {
    href: "/request-a-quote",
    title: "Request a Quote",
    sub: false,
  },
  // {
  //   title: "Account",
  //   sub: true,
  //   list: [
  //     { href: "/myProfile/profile", title: "Profile" },
  //     { href: "/myProfile/history", title: "My Booking" },
  //     { href: "/myProfile/changePassword", title: "Change Password" },
  //     { href: "/", title: "Signout" },
  //   ],
  // },
];

const Navbar = (props) => {
  console.log(props)
  const [navbar, setNavbar] = useState(false);
  const [showHover, setShowHover] = useState(true);
  const [showSub, setShowSub] = useState("");
  const router = useRouter();
  const [services, setServices] = useState([
    { href: "/services/man-van-services", title: "Man & Van" },
    { href: "/services/removal-services", title: "Removal" },
    { href: "/services/house-services", title: "House Removal services" },
    { href: "/services/office-services", title: "Office Removal" },
    { href: "/services/furniture-services", title: "Furniture and Large Items" },
    { href: "/services/motorbike-services", title: "Motorbike Transport" },
    { href: "/services/man-power-services", title: "Man and Power Only" },
    { href: "/services/piano-services", title: "Piano Transport" },
  ]);
  const [currentCity, setCurrentCity] = useState('');

 
  console.log(props?.user);
  return (
    <>
      <div className="flex justify-center  md:h-24 min-h-max h-auto drop-shadow-md bg-white w-full z-50 md:p-0 p-3">
        <div className="grid  max-w-7xl md:px-10 mx-auto w-full grid-cols-2">
          <div className="container flex  flex-wrap items-center justify-between mx-auto ">
            <div className="flex justify-center items-center">
              {/* lg:order-2 order-1  */}
              <div className={`flex justify-center items-center `}>
                <Link href={"/"}>
                  <img
                    className="md:w-[163px] w-32 object-cover"
                    src="/logo.png"
                    alt=""
                  />
                </Link>
              </div>
            </div>
            </div>
            <div className="flex justify-between ">
              <div className="flex justify-center items-center">
                <img className="w-[36px] h-[36px]" src="/whatsAppIcons.png" />
                <div className="pl-5 w-full">
                  <p className="text-black text-xs font-normal">Whats app</p>
                  <a className="text-black text-xs font-normal pt-1" href={`https://wa.me/07507984371`} target="_ blank">07507984371</a>
                </div>
              </div>

              <div className="md:flex justify-center items-center hidden">
                <img className="w-[36px] h-[36px]" src="/emailIcons.png" />
                <div className="pl-5 w-full">
                  <p className="text-black text-xs font-normal">E-mail</p>
                  <div className="flex flex-col justify-start items-start">
                  <a className="text-black text-xs font-normal pt-1" href="mailto:chuks@marlbrooksurveyors.co.uk">chuks@marlbrooksurveyors.co.uk</a>
                  <a className="text-black text-xs font-normal pt-1" href="mailto:CO@marlbrooks.com">CO@marlbrooks.com</a>
                  </div>
                </div>
              </div>

              <div className="md:flex justify-center items-center hidden">
                <img className="w-[36px] h-[36px]" src="/phoneNumberIcons.png" />
                <div className="pl-5 w-full">
                  <p className="text-black text-xs font-normal">Phone number</p>
                  <a className="text-black text-xs font-normal pt-1"  href="tel:02039001494">02039001494</a>
                </div>
              </div>
            </div>

         
        </div>
      </div>

      <nav className="flex justify-center  md:h-24 min-h-max h-auto drop-shadow-md bg-dark-blue w-full z-50 md:p-0 p-3">
        <div className="flex  max-w-7xl md:px-10 mx-auto w-full justify-between items-center ">
          <div className="container flex  flex-wrap items-center md:justify-center justify-between mx-auto ">
            {/* <div className="flex justify-center items-center lg:order-2 order-1 ">
            <div className={`flex justify-center items-center `}>
              <Link href={"/"}>
                <img
                  className="md:w-[163px] w-32 object-cover"
                  src="/logo.png"
                  alt="ADN removals service"
                />
              </Link>
            </div>
          </div> */}
            <div className="lg:hidden flex order-1">
              <button
                onClick={() => setNavbar(!navbar)}
                data-collapse-toggle="navbar-sticky"
                type="button"
                className="inline-flex items-center p-2 text-sm text-gray-500 rounded-lg lg:hidden  focus:outline-none focus:ring-2"
                aria-controls="navbar-sticky"
                aria-expanded="false">
                <span className="sr-only">Open main menu</span>
                <svg
                  className="w-6 h-6"
                  aria-hidden="true"
                  fill="white"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg">
                  <path
                    fillRule="evenodd"
                    d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                    clipRule="evenodd"
                  ></path>
                </svg>
              </button>
            </div>
            <div className="flex justify-between  w-full lg:w-auto lg:order-2 order-4 ">
              <div
                className={`flex-1 justify-self-center  lg:block pb-0 lg:mt-0 ${navbar ? "block" : "hidden"
                  }`}>
                <ul className="flex lg:items-center flex-col items-start p-2 mt-1  rounded-lg bg-dark-blue lg:flex-row lg:space-x-12 lg:mt-0 lg:text-sm lg:font-medium lg:border-0  lg:pl-0 pl-3">
                  {menuItems.map((menu, i) => (
                    <li key={i}>
                      {menu?.sub ? (
                        <div className="group relative">
                          <div
                            className="flex md:text-md  font-nunito font-semibold hover:font-bold  xl:text-lg py-1  pl-0 text-white  hover:text-[#92C0E9] md:text-center  hover:border-b-2 hover:border-custom-yellow relative group items-center"
                            onClick={() => {
                              if (showSub === menu?.title) {
                                setShowSub("");
                              } else {
                                setShowSub(menu.title);
                              }
                            }}
                            aria-current="page">
                            {menu.title === "Account" ? (
                              <>
                                {props?.user?.token !== undefined && (
                                  <div className="flex justify-center items-center h-10 w-10 bg-black rounded-full mr-5 border-2 border-custom-lightBule">
                                    <p className="text-white">
                                      {props?.user?.username
                                        ?.charAt(0)
                                        .toUpperCase()}
                                    </p>
                                  </div>
                                )}
                              </>
                            ) : (
                              menu.title
                            )}
                            {menu.title !== "Account" && (
                              <div
                                className={`${menu?.sub ? "block ml-2" : "hidden"
                                  }`}>
                                <TiArrowSortedDown
                                  className={`group-hover:lg:hidden lg:block ${showSub === menu?.title && "hidden"
                                    }`} />
                                <TiArrowSortedUp
                                  className={`group-hover:lg:block lg:hidden ${showSub !== menu?.title && "hidden"
                                    }`} />
                              </div>
                            )}
                          </div>
                          {menu?.sub && showHover && (
                            <div>
                              <div
                                className={`lg:absolute top-5 left-0 lg:min-w-[300px] group-hover:text-black   hidden group-hover:lg:block hover:lg:block z-50 ${showSub === menu?.title
                                  ? "group-hover:block hover:block"
                                  : "group-hover:hidden hover:hidden"
                                  }`}>
                                <div className="bg-white p-5 lg:shadow-inner z-10 rounded-md lg:mt-8">
                                  {menu.title === 'Account' && <ul>
                                    {menu?.list?.map((item) => (
                                      <li key={item?.title}>
                                        {item?.title === "Signout" ? (
                                          <div
                                            onClick={() => {
                                              Swal.fire({
                                                title: "Are you sure?",
                                                text: "Do you want to signout?",
                                                icon: "warning",
                                                showCancelButton: true,
                                                cancelButtonColor: "#d33",
                                                confirmButtonText: "Yes",
                                                cancelButtonText: "No",
                                              }).then(function (result) {
                                                if (result.isConfirmed) {
                                                  setNavbar(!navbar);
                                                  props.setUser({});
                                                  setShowHover(false);
                                                  setTimeout(() => {
                                                    setShowHover(true);
                                                  }, 1000);
                                                  localStorage.removeItem(
                                                    "userDetail"
                                                  );
                                                  localStorage.removeItem("token");
                                                  router.push('/')
                                                }
                                              })
                                            }}
                                            className="block font-nunito font-semibold hover:font-bold md:text-md cursor-pointer  text-lg py-1  pl-0  text-black  hover:text-custom-yellow text-left  hover:border-b-2 hover:border-custom-yellow ">
                                            {item.title}
                                          </div>
                                        ) : (
                                          <Link
                                            href={item?.href}
                                            onClick={() => {
                                              setNavbar(!navbar);
                                              setShowHover(false);
                                              setTimeout(() => {
                                                setShowHover(true);
                                              }, 1000);
                                            }}
                                            className="block font-nunito font-semibold hover:font-bold md:text-md  text-lg py-1  pl-0  text-black  hover:text-custom-yellow text-left  hover:border-b-2 hover:border-custom-yellow"
                                            aria-current="page">
                                            {item.title}
                                          </Link>
                                        )}
                                      </li>
                                    ))}
                                  </ul>}
                                  {menu.title === 'Services' && <ul>
                                    {menu?.list?.map((item) => (
                                      <li key={item?.title}>
                                        <Link
                                          href={item?.href}
                                          onClick={() => {
                                            setNavbar(!navbar);
                                            setShowHover(false);

                                            setTimeout(() => {
                                              setShowHover(true);
                                            }, 1000);
                                          }}
                                          className="block font-nunito font-semibold hover:font-bold md:text-md  text-lg py-1  pl-0  text-black  hover:text-custom-yellow text-left  hover:border-b-2 hover:border-custom-yellow"
                                          aria-current="page">
                                          {item.title}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>}
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <Link
                          href={menu.href}
                          onClick={() => setNavbar(!navbar)}
                          className="block text-md font-nunito font-semibold hover:font-bold xl:text-lg py-1  pl-0  text-white  hover:text-custom-yellow md:text-center  hover:border-b-2 hover:border-custom-yellow inter"
                          aria-current="page">
                          {menu.title}
                        </Link>
                      )}
                    </li>
                  ))}
                  {/* {props?.user?.token === undefined && (
                  <li className="lg:hidden block">
                    <Link
                      href="/auth/signIn"
                      onClick={() => setNavbar(!navbar)}
                      className="block md:text-md font-nunito font-semibold hover:font-bold text-lg py-1 pl-0  text-white  hover:text-[#92C0E9] md:text-center  hover:border-b-2 hover:border-[#92C0E9]"
                      aria-current="page">
                      Login
                    </Link>
                  </li>
                )} */}
                </ul>
              </div>
            </div>
          </div>
          {/* {props?.user?.token === undefined && <div className="pl-5">
          <button className="text-black text-[19px] font-bold bg-custom-yellow w-36  md:h-12 h-10 cardo md:block hidden" onClick={() => { router.push("/auth/signIn") }}>Login</button>
        </div>} */}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
