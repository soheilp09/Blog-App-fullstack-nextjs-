import setCookieOnRequest from '@utils/setCookieOnRequest';
import ActionsCommentFunc from 'app/(blogs)/blogs/_components/ActionsCommentFunc';
import { cookies } from 'next/headers';
import React from 'react';

async function CommentTable({ comments }) {
  const cookie = cookies();
  const options = setCookieOnRequest(cookie);



  const commentTableHead = [
    { id: 1, label: "#" },
    { id: 2, label: "عنوان کامنت" },
    { id: 3, label: "نام کاربر" },
    { id: 4, label: "تاریخ ایجاد" },
    { id: 5, label: "وضعیت" },
    { id: 6, label: "عملیات" },
  ];


  return (
    <table className='w-full'>
      <thead>
        <tr className='bg-primary-100 text-primary-900'>
          {commentTableHead.map((item) => (
            <th key={item.id} scope="col" className="px-4 py-2">{item.label}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {comments && comments.length > 0 ? (
          comments.map((item, index) => (
            <tr key={item._id} className='bg-white'>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>{index + 1}</div>
              </td>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>{item.content?.text || '-'}</div>
              </td>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>{item?.user?.name || "ـ"}</div>
              </td>
              <td className='px-4 py-2'>
                <div className='flex items-center justify-center'>
                  {new Date(item.createdAt).toLocaleDateString("fa-IR")}
                </div>
              </td>
              <td className='px-4 py-2 '>
                <div className={`flex  items-center justify-center w-full p-1  text-white  rounded-lg ${item.status === 2 ? "bg-success " : item.status === 1 ? "bg-primary-600" : "bg-rose-500"}`}><span className='flex justify-center'>{item.status === 2 ? "تایید شده" : item.status === 1 ? "در انتظار تایید" : "رد شده"}</span></div>
              </td>
              <td className='px-4 py-2'>
              <div className='flex items-center justify-center'>

                <ActionsCommentFunc options={options}  commentId={item._id}/>

              </div>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={commentTableHead.length} className='text-center py-4'>
              هیچ کامنتی یافت نشد.
            </td>
          </tr>
        )}
      </tbody>
    </table>
  );
}

export default CommentTable;
