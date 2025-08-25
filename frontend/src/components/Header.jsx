"use client"
import { useAuth } from 'Context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

function Header() {
const {user,isLoading} = useAuth();



  return (

 <div className={`bg-white  container p-3 w-full shadow-sm rounded-lg flex items-center justify-between ${isLoading ? "blur-sm" : ""}`}>
   <div className='flex gap-x-4 mr-8 items-center'>
     <Image
          src="/photos/10026257.png"
          width={35}
          height={35}
          alt="Blog Icon"
        />
     <Link href={"/"}><span>خانه</span></Link>
     <Link href={"/blogs"}><span>بلاگ ها</span></Link>
   </div>
   <div className='ml-8'>
     {user ? <Link href={"/profile"}><span>پروفایل</span></Link> : <Link href={"/signup"}><span>ورود</span></Link>}
   </div>
    </div>


  )
}

export default Header
