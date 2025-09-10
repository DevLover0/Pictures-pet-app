import React from 'react'

function Pictures({image , like ,views ,user}) {
  return (
    <li className=' mb-5  w-80 h-[435px]  ml-8 mt-10 m-auto border-1 border-black shadow rounded-xl'>
      <img 
        className="w-80 h-[80%] rounded-xl rounded-b-none border-black "
        src={image.webformatURL}
        alt="" 
      />
      <div className="mt-2 text-center">
        Posted by <span className='text-purple-500'>{user}</span>
      </div>
      <div className="mt-2 ml-3 font-semibold mb-2">
        <p>Views: <span className='text-red-500'>{views}</span></p>
        <p>Likes: <span className='text-red-500'>{like}</span></p>
      </div>
    </li>
  )
}

export default Pictures
