"use client"
import Image from 'next/image';
import React, { useState } from 'react'
import { MdOutlineReplay } from "react-icons/md";
import AnswerComments from './AnswerComments';
import Modal from '@/components/Modal';
import { useAuth } from 'Context/AuthContext';
import { useRouter } from 'next/navigation';
import { AnswerCommentAPI } from 'Services/CommentServices';
import toast from 'react-hot-toast';

function PostComments({post}) {
    const [isOpenModal,setIsOpenModal] = useState(false);
    const [text,setText] = useState("");
    const [parentId,setParentId] = useState("");
    const router = useRouter();
    const {user} =  useAuth();

   async function handelAnswerComment(e) {
        e.preventDefault();
        if(!user){
            router.push("/signup");
            return;
        }
        try {
            const {message} = await AnswerCommentAPI({postId:post._id,text,parentId});
            toast.success(message);
            setIsOpenModal(false);
            router.refresh("/blogs/*");
        } catch (error) {
            toast.error(error?.response?.data?.message);
        }

        
    }

    
    
  return (
    <>
        {isOpenModal ? <Modal open={isOpenModal} onClose={()=>setIsOpenModal(!isOpenModal)} title={"پاسخ به نظر"} >
<form onSubmit={handelAnswerComment} action="" className=''>
        <label htmlFor="">متن پاسخ</label>
        <input value={text} onChange={(e)=>setText(e.target.value)} className='w-full input mt-2' type="text"  />
        <button className='w-full mt-2 bg-primary-900 p-1.5 rounded-lg font-bold transition-all text-white hover:bg-white border-3 border-primary-900 hover:text-primary-900'>تایید</button>
</form>
    </Modal> : ""}
    <div className=' flex flex-col gap-2 mt-4'>
        {post.comments.map((item)=>{
            return <div key={item._id}><div className='bg-gray-50 flex flex-col p-2 rounded-lg shadow-sm' >
<div className='flex justify-between'>
    <div className='flex items-center gap-x-2 font-bold'>
        <Image className='rounded-full' alt={item.user.name} width={35} height={35} src={item.user.avatarUrl || "/photos/user-286.png"}/>
        <div className='flex flex-col'>
            <span className='text-sm'>{item.user.name}</span>
            <span className='text-sm font-light'>{item.createdAt}</span>
            {item.user.text}
        </div>
    </div>
   <div className='flex items-center'>
    <button onClick={()=>{setIsOpenModal(true),setParentId(item._id)}} className='flex items-center border rounded-lg p-1 hover:text-primary-900 transition-all'><MdOutlineReplay/> <span>پاسخ</span></button>

   </div>
</div>
<hr  className='mt-4 text-gray-400'/>

<p className='text-md m-2'>{item.content.text}</p>

            </div>
{item.answers.length > 0 ? <AnswerComments item={item}/> : ""}
            </div>
        })}

    </div>
    </>
  )
}

export default PostComments
