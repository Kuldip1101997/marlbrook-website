import React, { useState } from 'react'
import Faq from '@/components/Faq';

function Faqs() {
  return (
    <div className="bg-white w-full md:pt-24 pt-[92px]">
      <div className="max-w-7xl mx-auto w-full md:px-10 px-5 md:py-20 py-5">
        <p className="text-custom-darkBlue md:text-4xl text-2xl	italic font-normal AveriaSerifLibre w-full text-center">FAQ</p>
        <Faq />
      </div>
    </div>
  )
}

export default Faqs
