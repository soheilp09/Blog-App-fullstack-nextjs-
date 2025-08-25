import Image from 'next/image';
import React from 'react'
import { getPostBySlug } from 'Services/PostServices';


import Loading from '@ui/Loading';
import RelatedPosts from '../_components/RelatedPosts';
import PostComments from '../_components/PostComments';
import AddCommentsBTNs from '../_components/AddCommentsBTNs';


export async function generateMetadata({params}){
    const {postSlug} = params;
    const singlePost = await getPostBySlug(postSlug);
    const {post} = singlePost || {};
    
 return {
    title : `پست ${post.title}`
 }
}


async function page({params}) {
    const {postSlug} = params;
    const singlePost = await getPostBySlug(postSlug);
    const {post} = singlePost || {};
    
// if(!post.length) return <Loading/>;
  return (
  <div className='flex flex-col w-full bg-primary-900 h-56 '>
<div className='w-full flex flex-col items-center justify-center '>
    <div className='flex flex-col items-center justify-center w-2/6'>
        <div className='text-white font-bold mt-4 text-2xl'>
        {post.title}
      </div>
  <div className='text-white mt-4'>
{post.text}
    </div>
    <div className='mt-4 object-cover object-center hover:scale-90 transition-all duration-300 ease-out'>
          <Image className='rounded-xl' src={post.coverImageUrl}  width={500} height={500} alt={post.title}/>
    </div>

 <div className='mt-4 p-2 w-full'>
{post.related.length > 0 ? <RelatedPosts post={post}/> : ""}
 </div>

 <div className='mt-4 p-2 w-full'>
  <AddCommentsBTNs post={post}/>
  {post.comments.length > 0 ? <PostComments post={post}/> : <div className='mt-2'>نظری برای این بلاگ ثبت نشده</div> }
 </div>

</div>

</div>
  </div>
  )
}

export default page
