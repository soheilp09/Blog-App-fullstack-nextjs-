import Loading from '@ui/Loading';
import React, { Suspense } from 'react'
import { getAllComments } from 'Services/CommentServices'
import CommentTable from './CommentTable';

async function page() {
  const data =  await getAllComments();
  const {comments} = data || {};

    


  return (
    <div className='m-4'>

      <Suspense fallback={<Loading/>}>
        <CommentTable comments={comments}/>
      </Suspense>
    </div>
  )
}

export default page
