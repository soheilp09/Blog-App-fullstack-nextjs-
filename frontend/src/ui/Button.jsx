import React from 'react'


function Button({title,onClick}) {
  return (
  <button onClick={onClick} className='bg-primary-900 text-white p-2 font-bold rounded-lg transition-all border-3 border-primary-900 hover:bg-white hover:text-primary-900 hover:font-bold'> {title} </button>
  
  )
}

export default Button;
