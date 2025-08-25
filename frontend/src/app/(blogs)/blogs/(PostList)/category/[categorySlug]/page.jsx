import setCookieOnRequest from '@utils/setCookieOnRequest';
import CoverImage from 'app/(blogs)/blogs/_components/CoverImage';
import PostInteractions from 'app/(blogs)/blogs/_components/PostInteractions';
import ReadingContent from 'app/(blogs)/blogs/_components/ReadingContent';
import { cookies } from 'next/headers';
import Link from 'next/link';
import React from 'react'
import { getPostsByCategoryAPI } from 'Services/PostServices';

async function page({params}) {
   const categorySlug = params.categorySlug;
   const cookie = cookies();
   const options = setCookieOnRequest(cookie)
   const {posts} = await getPostsByCategoryAPI(categorySlug,options);
    

  return (
    <div>
{posts.length == 0 ? <p>هیچ پستی در این دسته بندی یافت نشد</p> : 
  <div className='grid grid-cols-3 gap-4'>
        {posts.map((item)=>{
            return <div key={item._id} className='bg-white p-1 border-1 rounded-lg border-gray-100 flex flex-col gap-4'>
           <CoverImage item={item}/>
           <Link href={`/blogs/${item.slug}`} className='flex items-center justify-center text-md font-bold'>
             {item.title}
           </Link>
         <ReadingContent item={item}/>
         <PostInteractions item={item}/>
                </div>
        }) }
    </div>
}  
    </div>
  )
}

export default page;