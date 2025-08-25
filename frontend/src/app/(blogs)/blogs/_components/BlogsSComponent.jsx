import Search from '@/components/Search'
import React from 'react'

function BlogsSComponent() {
  return (
   <div className='w-full p-4 flex justify-between items-center'>
            <span className='font-bold text-xl'>لیست بلاگ ها</span>
            <Search/>
        </div>
  )
}

export default BlogsSComponent;
