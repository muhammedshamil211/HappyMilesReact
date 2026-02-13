import React from 'react'

function Button({text,onClick}) {
  return (
    <div>
        <button className='bg-[#ff5100] text-[0.7rem] md:text-[1rem] text-white px-1.5 py-0.5 md:px-6 md:py-1.5 rounded-3xl cursor-pointer hover:text-[#ff5100] hover:bg-orange-200' onClick={onClick}>{text}</button>
    </div>
  )
}

export default Button