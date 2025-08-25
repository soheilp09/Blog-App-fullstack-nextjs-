import React, { Suspense } from 'react'
import PostsTable from './posts/PostsTable';
import Carts from './posts/Carts';
import Loading from '@ui/Loading';

async function page() {


  return (
    <div className='m-4'>
<Suspense fallback={<Loading/>}>
<Carts/>
</Suspense>

<div className='mt-8 flex flex-col'>
  <h1 className='text-xl font-bold mb-4'>آخرین پست ها</h1>

<Suspense fallback={<Loading/>}>
  <PostsTable sort={"sort=latest&limit=3"}/>
  </Suspense>

  
</div>
    </div>
  )
}

export default page
