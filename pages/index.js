import Image from "next/image";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });
import { IoIosArrowDown } from "react-icons/io";
import Faqs from "@/components/Faqs";
import Carouse from "@/components/Carouse";
import { useRouter } from "next/router";

export default function Home() {
  const router = useRouter();

  return (
    <div className="bg-white w-full md:pt-24 pt-[92px]">
      <section className="bg-white w-full relative flex flex-col justify-center items-center">
        <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
          <div className="grid md:grid-cols-2 grid-cols-1 w-full md:gap-0 gap-5">
            <div className="flex flex-col justify-end items-start relative">
              {/* <img src="/on-your-text.png" /> */}
              {/* <img src="/world-text.png" /> */}
              <p className="text-[#7BBCFF] md:text-4xl text-lg font-normal italic BadScript absolute md:top-[60px] -top-[10px] md:pl-7 pl-5">On your</p>
              <p className="text-dark-blue md:text-[64px] text-[32px] font-normal italic AveriaSerifLibre md:pt-0 pt-1">World</p>
              <p className="text-black md:text-2xl text-base	font-normal	AveriaSansLibre">If you have found an ideal property to buy, or you already have a flat with a low lease term and want to extend the lease, then you need an RICS Level 3 Building Survey, Level 2 Homebuyer and Valuation Survey, Level 2 Homebuyer Survey (without Valuation), Valuation Report or Lease extension Report.</p>
              {/* <p className="text-black md:text-2xl text-base	font-normal	AveriaSansLibre">We are an independent RICS accredited Residential Surveying practice who will help you make an informed decision when buying or selling your home.</p>
              <p className="text-black md:text-2xl text-base	font-normal	AveriaSansLibre">Contact us for a free, instant consultation and quote.</p>
              <p className="text-black md:text-2xl text-base	font-normal	AveriaSansLibre">Our experts could save you thousands and offer you peace of mind!</p>
              <p className="text-black md:text-2xl text-base	font-normal	AveriaSansLibre">We specialise in:</p>
              <p className="text-black md:text-2xl text-base	font-normal	AveriaSansLibre">RICS Level 3 Building Surveys, RICS Level 2 Homebuyer Surveys (with or without Valuation), Lease extensions  and Private Valuations</p>
              <p className="text-black md:text-2xl text-base	font-normal	AveriaSansLibre">We operate 24/7 enquiry line. Speak to us or make an inquiry!</p> */}
            </div>
            <div>
              <img className="w-full h-full object-contain" src="/homeImg.png" />
            </div>
          </div>
        </div>
      </section>

      <marquee className="w-full p-5 bg-dark-blue ">
        <div className="w-full flex">
      {[1,2,3,4,5,6,7,8,9,0,1,2,3,4,5,6].map((item )=>(  
         <div key={item} className="flex justify-start items-center ">
          <p className="w-[16px] h-[16px] bg-white rounded-full"></p>
          <p className="text-white font-normal md:text-3xl text-xl px-5">Who are we</p>
        </div>))}
        </div>
      </marquee>

      <section className="bg-white w-full relative flex flex-col justify-center items-center">
        <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
          <div className="grid md:grid-cols-2 grid-cols-1 w-full md:gap-0 gap-5 ">
            <div className="flex flex-col justify-center items-center relative">
              <div className=" bg-custom-lightGray w-full md:py-10 py-5 md:px-10 px-5 md:absolute -right-10">
                <p className="text-custom-darkBlue font-normal md:text-4xl text-2xl	 italic AveriaSerifLibre w-[250px]">From first steps to next steps</p>
                <p className="text-black md:text-[22px] text-base font-normal AveriaSerifLibre">We are an independent RICS accredited Residential Surveying practice who will help you make an informed decision when buying or selling your home.</p>
              </div>
            </div>
            <div>
              <img className="w-full h-full" src="/backgroundImg.png" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-dark-blue w-full md:py-20 py-5 md:px-0 px-5">
        <div className="max-w-7xl mx-auto w-full">
          <p className="text-white md:text-4xl	text-2xl italic font-normal AveriaSerifLibre w-full text-center">Why choose us !</p>
          <div className="grid md:grid-cols-3 grid-cols-1 w-full gap-5 md:pt-10 pt-5">
            <div className="border border-white rounded-[7px] md:p-10 p-5 bg-[#FFFFFF15] flex flex-col justify-start items-start">
              <p className="text-white md:text-2xl text-xl italic AveriaSerifLibre">Reason 1</p>
              <p className="text-white md:text-lg text-base italic AveriaSerifLibre pt-2">Our experts could save you thousands and offer you peace of mind!</p>
            </div>
            <div className="border border-white rounded-[7px] md:p-10 p-5 bg-[#FFFFFF15] flex flex-col justify-start items-start">
              <p className="text-white md:text-2xl text-xl italic AveriaSerifLibre">Reason 2</p>
              <p className="text-white md:text-lg text-base italic AveriaSerifLibre pt-2">RICS Level 3 Building Surveys, RICS Level 2 Homebuyer Surveys (with or without Valuation), Lease extensions  and Private Valuations</p>
            </div>
            <div className="border border-white rounded-[7px] md:p-10 p-5 bg-[#FFFFFF15] flex flex-col justify-start items-start">
              <p className="text-white md:text-2xl text-xl italic AveriaSerifLibre">Reason 3</p>
              <p className="text-white md:text-lg text-base italic AveriaSerifLibre pt-2">We operate 24/7 enquiry line. Speak to us or make an inquiry!</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white w-full relative flex flex-col justify-center items-center">
        <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:pt-20 pt-5">
          <div className="grid md:grid-cols-2 grid-cols-1 w-full md:gap-0 gap-5 ">
            <div className="flex flex-col justify-center items-center relative">
              <div className=" bg-custom-lightGray w-full md:py-10 py-5 md:px-10 px-5 md:absolute -right-10">
                <p className="text-custom-darkBlue font-normal md:text-4xl text-2xl italic AveriaSerifLibre">Surveys.</p>
                <p className="text-black md:text-[22px] text-base font-normal AveriaSerifLibre py-2">Buying a home or property is a huge commitment. At Marlbrooks Chartered Surveyors, we are committed to helping our clients make the right decision.</p>
                <p className="text-custom-darkBlue font-normal italic text-base	AveriaSerifLibre cursor-pointer" onClick={() => { router.push("/surveys"); }}>{'Know more >>'}</p>
              </div>
            </div>
            <div>
              <img className="w-full h-full" src="/homeImg1.png" />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
          <div className="grid md:grid-cols-2 grid-cols-1 w-full md:gap-0 gap-5 ">
            <div>
              <img className="w-full h-full" src="/homeImg1.png" />
            </div>
            <div className="flex flex-col justify-center items-center relative">
              <div className=" bg-custom-lightGray w-full md:py-10 py-5 md:px-10 px-5 md:absolute -left-10">
                <p className="text-custom-darkBlue font-normal md:text-4xl text-2xl italic AveriaSerifLibre">Valuation.</p>
                <p className="text-black md:text-[22px] text-base font-normal AveriaSerifLibre py-2">Whether you are purchasing or investing in a property, need a valuation for legal reasons or are unsure of the value of your home or property assets, you may need a Valuation Report.</p>
                <p className="text-custom-darkBlue font-normal italic text-base	AveriaSerifLibre cursor-pointer" onClick={() => { router.push("/valuation"); }}>{'Know more >>'}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <section style={{ background: 'radial-gradient(50% 50% at 50% 50%, #5EA1E8 0%, #0B4C90 100%)' }}>
        <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
          <p className="text-white md:text-4xl text-2xl	italic font-normal AveriaSerifLibre w-full text-center">FAQ</p>
          <div className="w-full pt-5">
            <div className="border border-white rounded-[6px] bg-[#ffffff25] md:p-5 p-3 flex justify-between items-center">
              <p className="text-white md:text-2xl text-base italic font-normal AveriaSerifLibre">Lorem ipsum dolor sit amet consectetur. Sit nunc neque massa pharetra luctus in.</p>
              <IoIosArrowDown className="text-white text-3xl md:ml-0 ml-2" />
            </div>

            <div className="border border-white rounded-[6px] bg-[#ffffff25] md:p-5 p-3 flex justify-between items-center mt-5">
              <p className="text-white md:text-2xl text-base italic font-normal AveriaSerifLibre">Lorem ipsum dolor sit amet consectetur. Sit nunc neque massa pharetra luctus in.</p>
              <IoIosArrowDown className="text-white text-3xl md:ml-0 ml-2" />
            </div>

            <div className="border border-white rounded-[6px] bg-[#ffffff25] md:p-5 p-3 flex justify-between items-center mt-5">
              <p className="text-white md:text-2xl text-base italic font-normal AveriaSerifLibre">Lorem ipsum dolor sit amet consectetur. Sit nunc neque massa pharetra luctus in.</p>
              <IoIosArrowDown className="text-white text-3xl md:ml-0 ml-2" />
            </div>

            <div className="border border-white rounded-[6px] bg-[#ffffff25] md:p-5 p-3 flex justify-between items-center mt-5">
              <p className="text-white md:text-2xl text-base italic font-normal AveriaSerifLibre">Lorem ipsum dolor sit amet consectetur. Sit nunc neque massa pharetra luctus in.</p>
              <IoIosArrowDown className="text-white text-3xl md:ml-0 ml-2" />
            </div>
          </div>
        </div>
      </section> */}

      <section>
        <Faqs/>
      </section>

      <section>
        <Carouse/>
      </section>

      {/* <section className="bg-white md:py-20 py-5">
      <div className='w-full'>
            <Carousel
              arrows={false}
              responsive={responsive}
              autoPlay={true}
              infinite={true}>
              {dates.map((d, i) => (
                <div className='slider' key={i}>
                  <img className='h-[300px] w-full object-cover' src={d.url} />
                </div>
              ))}
            </Carousel>
          </div>
      </section> */}

    </div>
  );
}
