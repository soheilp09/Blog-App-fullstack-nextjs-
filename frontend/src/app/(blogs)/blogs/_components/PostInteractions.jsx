"use client"
import React from 'react'
import toast from 'react-hot-toast';
import { GoComment } from "react-icons/go";
import { GoHeart } from "react-icons/go";
import { GoBookmark } from "react-icons/go";
import { likePostAPI } from 'Services/PostServices';
import { ToPersianNumber } from 'topersiannumber';
import { GoHeartFill } from "react-icons/go";
import { useRouter } from 'next/navigation';


function PostInteractions({item}) {
  const router = useRouter()

async function handleLikePosts(id){
  try {
   const {message} = await likePostAPI(id);
   toast.success(message);
   router.refresh();
  } catch (error) {
    toast.error(error?.response?.data?.message)
  }
}


  return (
    <div className='flex items-center justify-center gap-x-3 mb-1'>
        <button className='bg-gray-100 p-1 rounded-xl flex items-center justify-center hover:bg-gray-300 transition-all'>
            <span><GoComment className='w-6 h-6 text-gray-700 '/></span>
            <span className='text-gray-700'>{ToPersianNumber(item.commentsCount)}</span>
        </button>
         <button onClick={()=>handleLikePosts(item.id)} className='bg-rose-100 p-1 rounded-xl hover:bg-red-300 transition-all'>
           
              {item.isLiked ? <GoHeartFill className='w-6 h-6 text-rose-700'/> : <GoHeart className='w-6 h-6 text-rose-700'/>}
         </button>
          <button className='bg-primary-100  p-1 rounded-xl hover:bg-primary-300 transition-all'>
             <GoBookmark className='w-6 h-6 text-primary-700 '/>
          </button>
      
    </div>
  )
}

export default PostInteractions
