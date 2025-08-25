"use client"
import Modal from '@/components/Modal';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { MdOutlineDelete } from 'react-icons/md'
import { removeCategoryAPI } from 'Services/CategoriesServices'

function ActionDeleteCategory({option,categoryId}) {
    const router = useRouter();
    const [isOpen,setIsOpen] = useState(false)

        async function handelDeleteCategory(){
            try {
                const {message} = await removeCategoryAPI(categoryId,option);
                toast.success(message);
                router.refresh("/profile/categories")

            } catch (error) {
                toast.error(error?.response?.data?.message)
            }
          };

  return (
    <>
    <Modal open={isOpen} onClose={()=>setIsOpen(false)} title={"ایا از حذف دسته بندی مطعن هستید ؟"}>
         <div className='flex justify-between items-center gap-x-4 '>
      <button onClick={() => setIsOpen(false)} className='bg-primary-700 w-1/2 p-2 rounded-lg text-white transition-all hover:bg-primary-900 hover:font-bold border-rose-500'>انصراف</button>
      <button onClick={handelDeleteCategory}  className='bg-rose-500 w-1/2 p-2 rounded-lg text-white transition-all hover:bg-rose-700 hover:font-bold border-rose-500'>حذف</button>
    </div>
    </Modal>
      <button onClick={()=>setIsOpen(true)} className='rounded-lg p-0.5 hover:bg-rose-200 hover:p-1 text-rose-600 transition-all'><MdOutlineDelete className='w-7 h-7'/></button>
      </>
  )
}

export default ActionDeleteCategory;
