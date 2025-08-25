"use client";
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import React, { useState } from 'react'
import { FiSearch } from 'react-icons/fi'


function Search() {

        const [search,setSearch] = useState("");
        const searchParams = useSearchParams();
        const pathName = usePathname();
        const router = useRouter();
    
    
    function handelSearch(e) {
        e.preventDefault();
    
        const newParams = new URLSearchParams(searchParams.toString());
        if(search){
          newParams.set("search",search)
        }else{
          newParams.delete("search")
        }
        router.push(pathName + "?" + newParams.toString())
        
    }


  return (
    <form  onSubmit={handelSearch} className="max-w-md mx-auto className='mt-4 mb-4 text-xl font-bold'">   
    <div className="relative w-sm">
        <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
       <FiSearch className='w-6 h-6'/>
        </div>
        <input value={search} onChange={(e)=>setSearch(e.target.value)}  type="sarch" id="default-search" name='search' className="block w-full p-4 ps-10 text-sm text-gray-700 border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500" placeholder="جستجو میان پست ها ..."  />
        <button type="submit" className="text-white absolute end-2.5 bottom-2.5 bg-primary-900 hover:bg-blue-700 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 ">برو</button>
    </div>
</form>
  )
}

export default Search
