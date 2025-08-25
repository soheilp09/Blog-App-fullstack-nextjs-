import Link from 'next/link'
import React from 'react'
import { IoMdAdd } from "react-icons/io";

function AddPostBTN() {
  return (
  <Link className='bg-primary-900 text-white p-2 rounded-lg hover:bg-white border-3 border-primary-900' href={"/profile/posts/add"}><button className='flex items-center'><span>ایجاد پست جدید</span><span><IoMdAdd className='w-5 h-5'/></span></button></Link>
  )
}

export default AddPostBTN
