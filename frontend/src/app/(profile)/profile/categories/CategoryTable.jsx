import React from 'react'
import { getAllCategories } from 'Services/CategoriesServices'
import ActionDeleteCategory from './ActionDeleteCategory';
import { cookies } from 'next/headers';
import setCookieOnRequest from '@utils/setCookieOnRequest';

async function CategoryTable() {
    const cookie = cookies();
    const option = setCookieOnRequest(cookie)

    const data = await getAllCategories();
    const {categories} = data || {};
    const categoryTHhead = [{id:0,label:"#"},{id:1,label:"عنوان"},{id:3,label:"عنوان انگلیسی"},{id:4,label:"اسلاگ"},{id:5,label:"تاریخ ایجاد"},{id:6,label:"تاریخ اپدیت"},{id:7,label:"توضیحات"},{id:8,label:"عملیات"}]
    
    if(!categories.length) return <p>دسته بندی وجود ندارد</p>
  return (
    <table className=' w-full'>
       
   <thead className=''>
    <tr className='bg-primary-100 text-primary-900 '>
        {categoryTHhead.map((item)=>{
            return <th key={item.id}>{item.label}</th>
        })}
    </tr>
    </thead>
    <tbody>
        {categories && categories.length > 0 ? categories.map((item,index)=>{
            return <tr key={item._id} className='bg-white '>
                 <td><div className='flex items-center justify-center'>{index  + 1}</div></td>
                 <td><div className='flex items-center justify-center'>{item.title}</div> </td>
                 <td><div className='flex items-center justify-center'>{item.englishTitle}</div> </td>
                 <td><div className='flex items-center justify-center'>{item.slug}</div> </td>
                 <td><div className='flex items-center justify-center'>{new Date(item.createdAt).toLocaleDateString("fa")}</div> </td>
                 <td><div className='flex items-center justify-center'>{new Date(item.updatedAt).toLocaleDateString("fa")}</div> </td>
                  <td><div className='flex items-center justify-center'>{item.description}</div> </td>
                   <td><ActionDeleteCategory option={option} categoryId={item._id}/></td>
            </tr>
        }) : "دسنه بندی وجود ندارد."}
              
    </tbody>
    </table>
  )
}

export default CategoryTable
