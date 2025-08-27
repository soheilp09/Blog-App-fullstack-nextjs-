import React from 'react'
import ActionsBTNs from './ActionsBTNs';
import { getAllPostsAPI } from 'Services/PostServices';

async function PostsTable({sort = ""}) {
     const postTableHead = [{id:1,label:"#"},{id:2,label:"عنوان"},{id:3,label:"دسته بندی"},{id:4,label:"نویسنده"},{id:5,label:"تاریخ ایجاد"},{id:6,label:"نوع"},{id:7,label:"عملیات"}];
     const {posts} = await getAllPostsAPI(sort);
     console.log(posts);
     

if(!posts.length) return <p>پستی وجود ندارد.</p>;
  return (
     <table className=' w-full'>
   <thead className=''>
    <tr className='bg-primary-100 text-primary-900 '>
        {postTableHead.map((item)=>{
            return <th key={item.id}>{item.label}</th>
        })}
    </tr>
    </thead>
    <tbody>
        {posts && posts.length > 0 ? posts.map((item,index)=>{
            return <tr key={item._id} className='bg-white '>
                  <td><div className='flex items-center justify-center'>{index  + 1}</div></td>
                 <td><div className='flex items-center justify-center'>{item?.title}</div> </td>
                 <td><div className='flex items-center justify-center'>{item?.category?.title || "-"}</div></td>
                  <td><div className='flex items-center justify-center'>{item?.author?.name}</div> </td>
                  <td><div className='flex items-center justify-center'>{new Date(item?.createdAt).toLocaleDateString("fa")}</div></td>
                  <td><div className='flex items-center justify-center text-white'>{item?.type == "free" ?  <span className='badge_Type'>رایگان</span> : ""}</div></td>
                  <td><div className='flex items-center justify-center gap-x-3'>
                    <ActionsBTNs postName={item.title} postId={item._id}/>
                    </div></td>
            </tr>
        }) : "پستی وجود ندارد"}
              
    </tbody>
    </table>
  )
}

export default PostsTable
