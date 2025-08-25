"use client"
import BreadCrumbs from '@ui/BreadCrumbs'
import AddNewPostForm from 'app/(profile)/_Components/AddNewPostForm';
import React from 'react'

function page() {
    const breadCrums = [{id:"1",label:"پست ها",href:"/profile/posts"},{id:"2",label:"ایجاد پست",href:"/profile/posts/add",isActive:true},];
  return (
    <div className='m-4  flex flex-col'>
      <BreadCrumbs breadCrumbs={breadCrums}/>
      <h1 className='font-bold'>اضافه کردن پست جدید</h1>
    <AddNewPostForm/>
</div>
  )
}

export default page
