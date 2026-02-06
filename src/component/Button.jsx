import React from 'react'

function Button({text}) {
  return (
    <div>
        <button className='bg-[#ff5100] text-white px-6 py-1.5 rounded-3xl cursor-pointer'>{text}</button>
    </div>
  )
}

export default Button