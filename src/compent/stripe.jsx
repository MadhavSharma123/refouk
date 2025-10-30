import React from 'react'

function stripe({val}) {
  return (
    <div className='border-l-2 border-b-2 w-100 px-4 py-6 border-r-1 border-t-2 border-zinc-700 flex justify-between items-center'>
      <span><img src={val.url} alt="" /></span>
      <span>{val.number}</span>

    </div>
  )
}

export default stripe