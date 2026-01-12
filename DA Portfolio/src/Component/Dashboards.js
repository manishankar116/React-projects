import React from 'react'
import Dashboard1 from '../asserts/Dashboard1.jpg'
import D2 from '../asserts/D2.jpg'
import D3 from '../asserts/D3.jpg'
import D4 from '../asserts/D4.jpg'

const Dashboards = () => {
  return (
    <div className='dashboards bg-gray-100 pt-3' >
        <h2 className=' text-4xl flex justify-center items-center w-screen text-blue-950 font-bold mt-10 mb-10'>PowerBI Dashboards</h2>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-2 p-5">
                <div>
                    <img class="h-auto max-w-full rounded-lg shadow-md" src='https://res.cloudinary.com/manishankar0330/image/upload/v1708099568/asserts/bvx6mbxgrg4ncahstx9d.jpg' alt="" />
                </div>
                <div>
                    <img class="h-auto max-w-full rounded-lg shadow-md" src='https://res.cloudinary.com/manishankar0330/image/upload/v1708099490/asserts/xhwh0it5mjslfvvoykwp.jpg' alt="" />
                </div>
                <div>
                    <img class="h-auto max-w-full rounded-lg shadow-md" src='https://res.cloudinary.com/manishankar0330/image/upload/v1708056847/asserts/hofolqtklq3xn5esfgtl.jpg' alt="" />
                </div>
                <div>
                    <img class="h-auto max-w-full rounded-lg shadow-md" src='https://res.cloudinary.com/manishankar0330/image/upload/v1708056847/asserts/ansarygemgtoatxhu9tz.jpg' alt="" />
                </div>
        </div>
    </div>
  )
}

export default Dashboards