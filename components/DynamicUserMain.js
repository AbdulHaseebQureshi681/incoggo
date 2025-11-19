"use client"
import React, { useEffect, useState }    from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {FaFacebook, FaInstagram, FaTiktok, FaYoutube} from 'react-icons/fa'
const DynamicUserMain = ({requestedUser}) => {
  const pathname = usePathname()
  const base = `/${requestedUser?.username}`
  const tabs = [
    { label: 'Home', href: base },
    { label: 'Collections', href: `${base}/collections` },
    { label: 'About', href: `${base}/about` },
  ]



  return (<>
   
    <div className="img w-full relative">
      <Image className='object-cover w-full' src={requestedUser?.bannerImage || "/header.png"} alt="banner" width={1200} height={200} />
    <div className="pfp absolute -bottom-14 left-1/2 -translate-x-1/2 border border-white rounded-2xl">
      <Image className=' rounded-2xl  '  src={requestedUser?.profileImage || "/pfp.jpg"} alt="profile" width={120} height={120} />
    </div>
    </div>
    <div className="text-white flex flex-col gap-2 justify-center items-center my-16">
    <div className=' text-3xl font-bold'>{requestedUser?.username.replaceAll("%20", " ")}</div>
    <div className='text-slate-50' >{requestedUser?.bio}</div>
   
    </div>
   
   
    <div className="nav2 border-b-2 border-gray-700">
      
    </div>
    <div className="h-24 "></div>
  </>
  )
}

export default DynamicUserMain