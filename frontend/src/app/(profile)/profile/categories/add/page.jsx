import BreadCrumbs from '@ui/BreadCrumbs'
import React, { Suspense } from 'react'
import AddNewCategorytForm from './AddNewCategorytForm'
import { cookies } from 'next/headers'
import setCookieOnRequest from '@utils/setCookieOnRequest'
import Loading from '@ui/Loading'



function page() {
const breadCrums = [{id:1,href:"/profile/categories",label:"دسته بندی ها "},{id:2,href:"/profile/categories/add",label:"ایجاد دسته بندی جدید",isActive:true}]
const cookie = cookies();
const options = setCookieOnRequest(cookie)

  return (
    <div className='m-4  flex flex-col'>
      <BreadCrumbs breadCrumbs={breadCrums}/>
      <h1 className='font-bold'>اضافه کردن پست جدید</h1>
    <Suspense fallback={<Loading/>}>
      <AddNewCategorytForm options={options}/>
    </Suspense>
</div>
  )
}

export default page
