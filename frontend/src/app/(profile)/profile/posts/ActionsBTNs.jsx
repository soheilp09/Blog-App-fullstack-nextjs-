"use client"
import Modal from '@/components/Modal';
import RemoveBTns from 'app/(blogs)/blogs/_components/RemoveBTns';
import Link from 'next/link';
import React, { useState } from 'react'
import { FiEdit3 } from "react-icons/fi";
import { MdOutlineDelete } from "react-icons/md";

function ActionsBTNs({postName,postId}) {
  const [isOpenModal,setIsOpenModal] = useState(false);
  
  return (
         <>
         {isOpenModal ? <Modal open={isOpenModal} title={`ایا از حذف پست ${postName} مطمعن هستید ؟`} onClose={()=>setIsOpenModal(false)}><RemoveBTns  postId={postId} onClose={()=>setIsOpenModal(false)} setIsOpenModal={setIsOpenModal}/></Modal> : ""}
         <Link href={`/profile/posts/edit/${postId}`} className=' rounded-lg p-0.5 hover:bg-primary-200 hover:p-1 text-primary-900 transition-all '><FiEdit3 className='w-7 h-7'/></Link>
         <button onClick={()=>setIsOpenModal(true)} className=' rounded-lg p-0.5 hover:bg-rose-200 hover:p-1 transition-all text-rose-600'><MdOutlineDelete className='w-7 h-7'/></button>
 </>
 )
}

export default ActionsBTNs;
