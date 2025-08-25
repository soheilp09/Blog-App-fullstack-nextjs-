import React from 'react'
import { getAllPostsAPI } from 'Services/PostServices'
import CoverImage from './CoverImage';
import Link from 'next/link';
import ReadingContent from './ReadingContent';
import PostInteractions from './PostInteractions';
import { cookies } from 'next/headers';
import setCookieOnRequest from '@utils/setCookieOnRequest';

async function PostList({queries = ""}) {
  const cookie = cookies();
  const options = setCookieOnRequest(cookie)
  const {posts} = await getAllPostsAPI(queries,options);
    
  return ( posts.length > 0 ? (
    <div className='grid grid-cols-3 gap-4'>
        {posts.map((item)=>{
            return <div key={item._id} className='bg-white p-1 border-1 rounded-lg border-gray-100 flex flex-col gap-4'>
           <CoverImage item={item}/>
           <Link href={`blogs/${item.slug}`} className='flex items-center justify-center text-md font-bold'>
             {item.title}
           </Link>
           {/* post author reading  */}
         <ReadingContent item={item}/>
         <PostInteractions item={item}/>
         
                </div>
        }) }
    </div>
  ) : <h1 className='text-secondary-700 text-xl'>هیچ پستی با این عنوان یافت نشد</h1>

  )
}

export default PostList
