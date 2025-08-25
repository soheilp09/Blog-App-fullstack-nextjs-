import Header from '@/components/Header'
import React from 'react'

function layout({children}) {
  return (
<div className='flex justify-center items-center flex-col w-full '>
        <Header/>
      {children}
</div>
  )
}

export default layout
