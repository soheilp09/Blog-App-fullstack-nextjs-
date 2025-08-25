import React, { Suspense } from 'react'
import PostsTable from './PostsTable'
import Loading from '@ui/Loading'
import Search from 'app/(profile)/_Components/Search'
import queryString from 'query-string'
import AddPostBTN from 'app/(profile)/_Components/AddPostBTN'



 function page({searchParams}) {
  const queries = queryString.stringify(searchParams);


    

  return (<div className='m-4'>
    <div className='flex items-center justify-between'>
      <p className='mt-4 mb-4 text-xl font-bold'>لیست پست ها</p>
      <Search/>
      <AddPostBTN/>
    </div>
    <Suspense fallback={<Loading/>}>
    <PostsTable sort={queries}/>
    </Suspense>
  </div>


  )
}

export default page
