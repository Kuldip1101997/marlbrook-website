import React from 'react'
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";

function Carouse() {
    const dates = [
        {
          url: '/Rectangle-1.png'
        },
        {
          url: '/Rectangle-2.png'
        },
        {
          url: '/Rectangle-3.png'
        },
        {
          url: '/Rectangle-4.png'
        },
        {
          url: '/Rectangle-5.png'
        },
      ];

    const responsive = {
        superLargeDesktop: {
          // the naming can be any, depends on you.
          breakpoint: { max: 4000, min: 3000 },
          items: 5
        },
        desktop: {
          breakpoint: { max: 3000, min: 1024 },
          items: 5
        },
        tablet: {
          breakpoint: { max: 1024, min: 464 },
          items: 2
        },
        mobile: {
          breakpoint: { max: 464, min: 0 },
          items: 1
        }
      };

  return (
    <div>
         <section className="bg-white md:py-20 py-5">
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
      </section>
    </div>
  )
}

export default Carouse
