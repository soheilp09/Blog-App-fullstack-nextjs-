import React from 'react'
import ProfileSidBar from './_Components/ProfileSidBar'
import ProfileHeader from './_Components/ProfileHeader'
import ReactQueryProvider from 'app/ReactQueryProvider'

function layout({children}) {
  return (
    <div className='flex flex-col w-full container'>
    <ReactQueryProvider>
     <ProfileHeader/>
        <div className=' flex '>
            <ProfileSidBar/>
            <div className='w-10/12 bg-gray-50 rounded-lg mr-0.5'>{children}</div>
        </div>
        </ReactQueryProvider>
    </div>
  )
}

export default layout
