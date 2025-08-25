"use client"
import Modal from '@/components/Modal';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { FiEdit3 } from "react-icons/fi";
import { MdOutlineDeleteOutline } from "react-icons/md";
import { editCommentsAPI, removeCommentsAPI } from 'Services/CommentServices';

function ActionsCommentFunc({options, commentId}) {
  const [isOpen, setIsOpen] = useState(false);
   const [isOpenDeleteModal, setIsOpenDeleteModal] = useState(false);
  const [status, setStatus] = useState();
  const router = useRouter();

  const statuses = [
    {id: 0, status: 0, label: "رد شده"},
    {id: 1, status: 1, label: "در انتظار تایید"},
    {id: 2, status: 2, label: "تایید شده"}
  ];

  async function handelEditComment(e) {
    e.preventDefault();
    try {
      const { message } = await editCommentsAPI({ id: commentId, data:{status} }, options);
      router.refresh("/profile/comments");
      toast.success(message);
      setIsOpen(false);
    } catch (error) {
       toast.error(error?.response?.data?.message);
    }
  };

  async function handelDeleteComment() {
    try {
      const {message} = await removeCommentsAPI(commentId,options);
      toast.success(message);
      router.refresh("/profile/comments");
      setIsOpenDeleteModal(false);

    } catch (error) {
       toast.error(error?.response?.data?.message);
    }
    
  }



  return (
    <>
      <Modal open={isOpen} onClose={() => setIsOpen(false)} title={"ویرایش نظر"}>
        <form onSubmit={handelEditComment}>
          <select 
            value={status} 
            onChange={(e) => setStatus(e.target.value)} 
            className='w-full'
          >
            {statuses.map((item) => (
              <option key={item.id} value={item.status}>{item.label}</option>
            ))}
          </select>
          <button type='submit' className='bg-primary-900 w-full mt-4 p-2 rounded-lg text-white '>تایید</button>
        </form>
      </Modal>
        <Modal open={isOpenDeleteModal} onClose={() => setIsOpenDeleteModal(false)} title={"ایا از حذف کامنت مطمعن هستید ؟"}>
       <div className='flex justify-between items-center gap-x-4 '>
      <button onClick={() => setIsOpenDeleteModal(false)} className='bg-primary-700 w-1/2 p-2 rounded-lg text-white transition-all hover:bg-primary-900 hover:font-bold border-rose-500'>انصراف</button>
      <button onClick={handelDeleteComment}  className='bg-rose-500 w-1/2 p-2 rounded-lg text-white transition-all hover:bg-rose-700 hover:font-bold border-rose-500'>حذف</button>
    </div>
      </Modal>
      <div className='flex items-center justify-center gap-x-4'>
        <button className='rounded-lg p-0.5 hover:bg-primary-200 hover:p-1 text-primary-900 transition-all ' onClick={() => setIsOpen(true)}>
          <FiEdit3 className='w-7 h-7 text-primary-700 ' />
        </button>
        <button className='rounded-lg p-0.5 hover:bg-rose-200 hover:p-1 text-rose-700 transition-all' onClick={() => setIsOpenDeleteModal(true)}>
          <MdOutlineDeleteOutline className='w-7 h-7 text-rose-600 ' />
        </button>
      </div>
    </>
  )
} 

export default ActionsCommentFunc;
