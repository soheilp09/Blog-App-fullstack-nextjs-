import React, { Suspense } from 'react'
import UsersTable from './UsersTable'
import Loading from '@ui/Loading'

function page() {
  return (
    <div className='m-4'>
      <Suspense fallback={<Loading/>}>
        <UsersTable/>
      </Suspense>
    </div>
  )
}

export default page
