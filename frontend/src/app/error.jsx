"use client"
import React from 'react'

function Error({error,reset}) {
  return (
    <div className='container xl:max-w-screen-xl'>
        <div className='flex justify-center pt-10'>
            <div>
                <p className='text-xl font-bold text-red-600 mb-8'>{error.message}</p>
                <button className='bg-primary-900 p-2 text-white font-bold rounded-lg' onClick={reset}>تلاش مجدد</button>
            </div>
        </div>
    </div>
  )
}

export default Error
