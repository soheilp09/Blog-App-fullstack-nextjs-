import Image from 'next/image';
import React from 'react'

function AnswerComments({item}) {
    
    
  return (
    <div className='flex flex-col mt-2 gap-y-2'>
        {item.answers.map((item)=>{
            return <div className='bg-gray-200 shadow-sm p-2 mr-4 ml-4 flex flex-col  rounded-md' key={item._id}>
                <div className='flex items-center justify-start '>
                    <Image className='rounded-full' src={item.user.avatarUrl || "/photos/user-286.png"} width={30} height={30} alt={""}/>
                    <div className='flex flex-col mr-1'>
                        <span className='font-bold text-sm'>{item.user.name}</span>
                        <span className='text-sm'>{item.createdAt}</span>
                    </div>
                </div>
              <hr className='mt-2 text-primary-700' />
             <p className='mt-2'>{item.content.text}</p>

            </div>
        })}
      
    </div>
  )
}

export default AnswerComments
