import React, { Suspense } from 'react'
import PostList from '../_components/PostList'
import Loading from '@ui/Loading'
import queryString from 'query-string'

function page({searchParams}) {

  const queries = queryString.stringify(searchParams);

  
  return (
<div>
<Suspense fallback={<Loading/>}>
  <PostList queries={queries}/>
</Suspense>
</div>
  )
}

export default page
