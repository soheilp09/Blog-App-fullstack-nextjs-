import BreadCrumbs from '@ui/BreadCrumbs';
import AddNewPostForm from 'app/(profile)/_Components/AddNewPostForm';
import React from 'react'
import { getPostById } from 'Services/PostServices';

async function page({params}) {
    const editPostID = params.editPostId;
    const data = await getPostById(editPostID);
    const {post} = data || {};
    const breadCrumbs = [{id:"1",href:"/profile/posts",label:"پست ها"},{id:"2",href:`/profile/posts/edit/${editPostID}`,label:"ویرایش پست",isActive:true}]
    
    if(!post) return <p>پستی یافت نشد !</p>
  return (

    <div className='m-4'>
        <BreadCrumbs breadCrumbs={breadCrumbs}/>

        <AddNewPostForm postToEdit={post}/>


      
    </div>
  )
}

export default page
