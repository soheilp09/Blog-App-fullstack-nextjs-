import Link from 'next/link';
import React from 'react'
import { getAllCategories } from 'Services/CategoriesServices'

async function Category() {
  const {categories} = await getAllCategories();

  
  return (
    <div className='w-2/12 mr-4'>
      <ul className='space-y-4'>
        {categories.map((item)=>{
          return <Link key={item._id} className='categoryLi ml-4 flex flex-col'  href={`/blogs/category/${item.slug}`}>{item.title}</Link>
        
        })}

      </ul>
      
    </div>
  )
}

export default Category
