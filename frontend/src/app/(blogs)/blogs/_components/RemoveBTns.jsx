"use client"
import { useMutation} from '@tanstack/react-query'
import Loading from '@ui/Loading';
import { useRouter } from 'next/navigation';
import React from 'react'
import toast from 'react-hot-toast';
import { removePostAPI } from 'Services/PostServices';

function RemoveBTns({postId,onClose,setIsOpenModal}) {
  
    const {isPending,mutateAsync} = useMutation({mutationKey:["delete-Post"],mutationFn:removePostAPI});
    const router = useRouter()

   async function handelDeletePost() {

    try {
         const {message} = await mutateAsync(postId);
         toast.success(message);
         router.refresh("/profile/posts");
         setIsOpenModal(false);
      
    } catch (error) {
         toast.error(error?.response?.data?.message);
    }
    
   } 

  return (
    <div className='flex justify-between items-center gap-x-4 '>
      <button onClick={onClose} className='bg-primary-700 w-1/2 p-2 rounded-lg text-white transition-all hover:bg-primary-900 hover:font-bold border-rose-500'>انصراف</button>
      {isPending ? <span className=' flex flex-1 items-center justify-center'><Loading/></span> :  <button onClick={handelDeletePost}  className='bg-rose-500 w-1/2 p-2 rounded-lg text-white transition-all hover:bg-rose-700 hover:font-bold border-rose-500'>حذف</button>}
    </div>
  )
}

export default RemoveBTns;
