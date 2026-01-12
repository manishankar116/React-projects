import React from 'react'

const Sender = ({message, createdAt}) => {
  return (
    <div className=' mb-1' >

        <div className="flex justify-end">
            <div className="bg-blue-200 text-black p-2 rounded-lg max-w-xs">
                {message}
            </div>
        </div>

        <div className=' flex justify-end text-xs text-gray-500'>
          {createdAt.toDate().getHours()}: {createdAt.toDate().getMinutes()}
        </div>
    </div>
  )
}

export default Sender