import Link from 'next/link'
import React from 'react'

function BreadCrumbs({breadCrumbs}) {
  return (
    <div className='flex gap-x-2 mb-4'>
        {breadCrumbs.map((item)=>{
            return <Link className='text-md' key={item.id} href={item.href}><span className={`font-light ${item.isActive ? "text-blue-500" : ""}`}>{item.label} {!item.isActive ? <span>/</span> : ""}</span></Link>
        })}
      
    </div>
  )
}

export default BreadCrumbs
