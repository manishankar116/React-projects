import React from 'react'

const Reciever = ({message, createdAt}) => {
  return (
    <div>
        <div class="flex mb-1">
            <div class="bg-gray-300 text-black p-2 rounded-lg max-w-xs">
                {message}
            </div>
        </div>
        
        <div className=' flex  text-xs'>
          {createdAt.toDate().getHours()}: {createdAt.toDate().getMinutes()}
        </div>
    </div>
  )
}

export default Reciever