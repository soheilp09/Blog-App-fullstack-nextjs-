import setCookieOnRequest from '@utils/setCookieOnRequest';
import { cookies } from 'next/headers';
import React from 'react'
import { getAllUsers } from 'Services/AuthServices'

async function UsersTable() {
    const cookie = cookies();
    const option = setCookieOnRequest(cookie)
    const data = await getAllUsers(option);
    const {users} = data || {};
    const usersThead = [{id:0,label:"#"},{id:1,label:"نام"},{id:2,label:"ایمیل"},{id:3,label:"تاریخ ثبت نام"},{id:4,label:"تعداد لایک"}]

    
  return (
  <table className='w-full'>
      <thead>
        <tr className='bg-primary-100 text-primary-900'>
          {usersThead.map((item) => (
            <th key={item.id} scope="col" className="px-4 py-2">{item.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {users && users.length > 0 ? (
          users.map((item, index) => (
            <tr key={item._id} className='bg-white'>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>{index + 1}</div>
              </td>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>{item.name}</div>
              </td>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>{item.email}</div>
              </td>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>
                  {new Date(item.createdAt).toLocaleDateString("fa-IR")}
                </div>
              </td>
                <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>{item.likedPosts.length}</div>
              </td>
        
           
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={usersThead.length} className='text-center py-4'>
              هیچ کاربری وجود ندارد.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  )
}

export default UsersTable
