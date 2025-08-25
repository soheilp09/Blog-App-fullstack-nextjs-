import Image from 'next/image'
import Link from 'next/link';
import React from 'react'

function RelatedPosts({post}) {
    
  return (
  <div className='flex flex-col'>
  <h1 className='text-xl font-bold'>پست های مرتبط</h1>
  <div className='grid grid-cols-3 gap-x-1'>
  {post.related.map((item)=>{
    return <Link href={`/blogs/${item.slug}`} key={item._id} className='bg-white p-1 border-1 rounded-lg border-gray-100 shadow-sm flex flex-col gap-4'>
           <Image className='h-28' src={item.coverImageUrl} width={200} height={200}   alt={item.title}/>
       <div className='flex justify-between'>
         <span className=' text-sm font-light'>{(item.title).slice("0","11")}</span>
          <span className=' text-sm font-light'>{item.author.name}</span>
       </div>
    </Link>
  })}
  </div>

</div> 
  )
}

export default RelatedPosts
