import React, { Suspense } from 'react'
import CategoryTable from './CategoryTable'
import Loading from '@ui/Loading'
import Link from 'next/link'
import { BsPlus } from 'react-icons/bs';

function page() {
  return (
    <div className='m-4 flex flex-col'>
        <div className='flex justify-between items-center mb-4'>
           <h2 className='text-xl font-bold'>لیست دسته بندی ها</h2>
        <button className='bg-primary-900 text-white p-2 font-bold rounded-lg transition-all border-3 border-primary-900 hover:bg-white hover:text-primary-900 hover:font-bold'><Link className='flex items-center' href={"/profile/categories/add"}><BsPlus className='w-7 h-7'/> <span>ایجاد دسته بندی جدید</span></Link></button>  
        </div>

<Suspense fallback={<Loading/>}>
        <CategoryTable/>
        </Suspense>
    </div>
  )
}

export default page
