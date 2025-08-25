"use client"
import Link from 'next/link'
import React from 'react'
import { TbLayoutDashboard } from "react-icons/tb";
import { BsFillFileEarmarkPostFill } from "react-icons/bs";
import { GoComment } from "react-icons/go";
import { MdOutlineCategory } from "react-icons/md";
import { HiOutlineUsers } from "react-icons/hi";
import { SlLogout } from "react-icons/sl";
import { usePathname, useRouter } from 'next/navigation';
import { TiHomeOutline } from "react-icons/ti";
import { logoutAPI } from 'Services/AuthServices';
import toast from 'react-hot-toast';

function ProfileSidBar() {
    const pathName = usePathname();
    const router = useRouter()
    async function handelLogout (){
      try {
         await logoutAPI();
         toast.success("شما با موفقیت از حساب کاربری خود خارج شدید")
        router.push("/")
      } catch (error) {
        toast.error(error.message)
      }

    }


  return (
<div className='w-2/12 h-screen bg-white rounded-lg flex flex-col'>
<ul className='flex flex-col mt-4 gap-y-4 mr-2 ml-2 '>
<Link className={`activeLink`} href={"/"}  ><span><TiHomeOutline className='w-6 h-6'/></span><span>صفحه اصلی</span></Link>
<Link className={`activeLink  ${pathName == "/profile" ? "aciveingLink" : ""}`} href={"/profile"}  ><span><TbLayoutDashboard className='w-6 h-6'/></span><span>داشبورد</span></Link>
<Link className={`activeLink  ${pathName == "/profile/posts" ? "aciveingLink" : ""}`} href={"/profile/posts"}  ><span><BsFillFileEarmarkPostFill className='w-6 h-6'/></span><span>پست ها</span></Link>
<Link className={`activeLink  ${pathName == "/profile/comments" ? "aciveingLink" : ""}`} href={"/profile/comments"}  ><span><GoComment className='w-6 h-6'/></span> <span>نظرات</span></Link>
<Link className={`activeLink  ${pathName == "/profile/categories" ? "aciveingLink" : ""}`} href={"/profile/categories"}  ><span><MdOutlineCategory className='w-6 h-6'/></span><span>دسته بندی ها</span></Link>
<Link className={`activeLink  ${pathName == "/profile/users" ? "aciveingLink" : ""}`} href={"/profile/users"}  ><span><HiOutlineUsers className='w-6 h-6'/></span><span>کاربران</span></Link>
<button onClick={handelLogout} className='activeLink hover:text-primary-900 transition-all font-bold' href={"/profile/logout"} ><span><SlLogout className='w-6 h-6'/></span><span>خروج</span></button>
</ul>

</div>
  )
}

export default ProfileSidBar
