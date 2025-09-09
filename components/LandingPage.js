import React from 'react'
import Image from "next/image";
import { Feature16 } from '@/components/FeaturePage';
import { Hero1 } from '@/components/hero1';
const LandingPage = () => {
  return (
        <>
        <div className='container mx-auto' >
     <Hero1 />
        </div>
          <div className="bg-white h-2 opacity-10"></div>
          <div className="text-white container mx-auto my-15 " >
            <h1 className="text-center my-4 text-3xl    font-bold " >You can support your favorite creators</h1>
            <div className="flex justify-around my-8 mt-12 gap-5 items-center" >
              <div className="item w-[20%] space-y-3 flex flex-col items-center">
            <Image className=" bg-gray-800 p-2 rounded-full " src="/cash-289_512.gif" alt="" width={80} height={80} />
            <p>Fund Yourself</p>
              </div>
              <div className="item w-[20%] space-y-3 flex flex-col items-center">
            <Image className=" bg-gray-800 p-2 rounded-full " src="https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbG9ncHBzMmxiM2FsNThuZW9ycXZjd2d3OWQwdGhreHp0bGJ3ZzBqdyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/fsLU6qu7OddhGHDvso/giphy.gif" alt="" width={80} height={80} />
            <p className="text-center w-[70%]    " >Built around fans & creators</p>
              </div>
              <div className="item w-[20%] space-y-3 flex flex-col items-center">
            <Image className=" bg-gray-800 p-2 rounded-full " src="/spring-20172_512.gif" alt="" width={80} height={80} />
            <p className="text-center w-[70%] " >Turn passion into growth</p>
              </div>
                        
            
    
            </div>
          </div>
          <div className="bg-white h-2 opacity-10"></div>
          <div className='container mx-auto my-15' >
          <Feature16 />
          </div>
        </>
  )
}

export default LandingPage
