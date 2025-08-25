"use client"
import Button from '@ui/Button';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React from 'react'

function notFound() {
  const router = useRouter();
  return (
<div className='flex flex-col justify-center items-center'>
   <Image 
      src="/photos/Oops! 404 Error with a broken robot-cuate.svg" // Path to your image (can be static or external URL)
      alt="Description of image"
      width={600}
      height={600}
    />
    <h1 className='text-2xl font-bold'>صفحه ای که به دنبال ان میگردید یافت نشد</h1>
    <br />
   <Button onClick={()=>router.back(-1)} title={"برگرد به سایت"}/>
</div>
 
  )
}

export default notFound;
