import React from 'react'
import Image from "next/image";
import { Feature16 } from '@/components/FeaturePage';
import { Hero1 } from '@/components/hero1';
import VideoComp from './videocomp';
import { Faq1 } from './faq1';
const LandingPage = () => {
  return (
        <>
        <div className='container mx-auto' >
     <Hero1 />
        </div>
          {/* <div className="bg-white h-2 opacity-10"></div> */}
      <VideoComp />
          {/* <div className="bg-white h-2 opacity-10"></div> */}
          <div className='container mx-auto my-15' >
          <Feature16 />
          </div>
          <div className='container mx-auto mb-12 w-[90%] sm:w-full' >
          <Faq1 />
          </div>
        </>
  )
}

export default LandingPage
