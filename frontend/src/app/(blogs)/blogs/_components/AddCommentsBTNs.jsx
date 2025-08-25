"use client"
import Modal from '@/components/Modal';
import { useAuth } from 'Context/AuthContext';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { AddNewCommentAPI } from 'Services/CommentServices';

function AddCommentsBTNs({post}) {
    const [isOpenModal,setIsOpenModal] = useState(false);
    const [text,setText] = useState("");
    const {user} = useAuth();
    const router = useRouter()

    async function handelAddNewComment(e) {
        e.preventDefault();
        if(!user){
            router.push("/signup");
            return;
        }
        try {
          const {message} = await AddNewCommentAPI({postId:post._id,text});
            toast.success(message);
            setIsOpenModal(false);
            router.refresh("/blogs/**")
            
        } catch (error) {
            toast.error(error?.response?.data?.message);
        }

        
        
    }


  return (
    <>
    {isOpenModal ? <Modal open={isOpenModal} onClose={()=>setIsOpenModal(!isOpenModal)} title={"ثبت نظر جدید"} description='نظر خود را وارد کنید'>
<form onSubmit={handelAddNewComment} action="" className=''>
        <label htmlFor="">متن نظر</label>
        <input value={text} onChange={(e)=>setText(e.target.value)} className='w-full input mt-2' type="text"  />
        <button className='w-full mt-2 bg-primary-900 p-1.5 rounded-lg font-bold transition-all text-white hover:bg-white border-3 border-primary-900 hover:text-primary-900'>تایید</button>
</form>
    </Modal> : ""}

  <div className='flex items-center justify-between'>
    <h2 className='text-xl font-bold'>نظرات</h2>
    <button onClick={()=>setIsOpenModal(true)} className='border-2 p-2 rounded-lg text-secondary-700 hover:text-primary-900 transition-all'>ثبت نظر جدید</button>
  </div>
  </>
  )
}

export default AddCommentsBTNs;
