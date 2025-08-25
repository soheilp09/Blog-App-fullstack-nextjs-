import React from 'react'
import Category from '../_components/Category'
import BlogsSComponent from '../_components/BlogsSComponent'


export const metadata = {
  title:"لیست بلاگ ها"
}


function layout({children}) {
  return (
    <div className='flex flex-col container  justify-center items-center  w-full'>
        <BlogsSComponent/>
        <div className='flex w-full h-screen'>
            <Category/>
            <div className='w-10/12 bg-gray-100'>{children}</div>
          
        </div>
      
      
    </div>
  )
}

export default layout
