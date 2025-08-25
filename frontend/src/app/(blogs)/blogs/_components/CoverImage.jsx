import Image from 'next/image'
import React from 'react'

function CoverImage({item}) {
  return (
     <div className='relative aspect-video overflow-hidden rounded-md'>
                    <Image src={item.coverImageUrl}
                    width={450}
                    height={450}
                    className='object-cover object-center hover:scale-110 transition-all duration-300 ease-out'
                      alt={item.title} quality={80}/>
                </div>
  )
}

export default CoverImage
