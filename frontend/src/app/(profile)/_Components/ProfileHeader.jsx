"use client"
import Loading from '@ui/Loading';
import { useAuth } from 'Context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react'

function ProfileHeader() {
    const { user, isLoading } = useAuth();

    if (!user) return <Loading />;

    return (
        <div className={`bg-white p-3 flex items-center justify-between mb-0.5 rounded-lg ${isLoading ? "blur-xs" : ""}`}>
            <div className='w-4/12 flex items-center justify-between'>
                <Link href={"/blogs"} className='flex items-center gap-x-1'>
     <Image
      src="/photos/10026257.png"
      width={35}
      height={35}
      alt="Blog Icon"
    />
    <span>نکست بلاگ</span>

                
                </Link>
                <div className='font-bold'>
                    <p>سلام:‌ <span className='text-primary-900'> {user?.name || ""} </span> خوش آمدید</p>
                </div>
            </div>
            <div>
                <Image 
                    src={user?.avatarUrl || "/photos/user-286.png"} 
                    width={35} 
                    height={35} 
                    alt={user?.name || "کاربر"} 
                />
            </div>
        </div>
    );
}

export default ProfileHeader;
