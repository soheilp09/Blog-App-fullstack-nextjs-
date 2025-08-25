import React from 'react'

function layout({children}) {
  return (
    <div className='flex items-center justify-center  mt-4 w-full'>
        <div className='w-3/12 p-2 '>
            {children}
        </div>
      
    </div>
  )
}

export default layout
