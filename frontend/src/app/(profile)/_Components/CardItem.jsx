import React from 'react'

function CardItem({itemNumber,title,icon}) {
  return (
    <div className='bg-gray-200 p-1 flex flex-col justify-center items-center rounded-lg shadow-sm'>
        <div className='flex items-center p-1 gap-x-2 font-bold'>
           <span>{icon}</span>
           <span>{title}</span>   
        </div>
<div className='bg-white w-full p-4 rounded-lg flex items-center justify-center text-2xl font-bold shadow-sm'>
  <span>{itemNumber}</span>
</div>
      
    </div>
  )
}

export default CardItem
