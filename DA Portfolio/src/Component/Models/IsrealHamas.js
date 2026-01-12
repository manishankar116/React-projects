import React from 'react'
import one from '../../asserts/Isreal Hamas War/one.jpg'
import two from '../../asserts/Isreal Hamas War/two.jpg'
import three from '../../asserts/Isreal Hamas War/three.jpg'
import four from '../../asserts/Isreal Hamas War/four.jpg'
import five from '../../asserts/Isreal Hamas War/five.jpg'
import six from '../../asserts/Isreal Hamas War/six.jpg'
import seven from '../../asserts/Isreal Hamas War/seven.jpg'
import eight from '../../asserts/Isreal Hamas War/eight.jpg'



const IsrealHamas = ({onClose}) => {

    const images = [one, two, three, four, five, six, seven, eight]

  return (
    <div className=' fixed  inset-0 bg-white p-5 bg-opacity-30 backdrop-blur-sm flex justify-center items-center flex-col'>
        <div className='  min-h-screen overflow-y-auto'>
            <button onClick={onClose} className=' fixed mt-5 bg-red-100 text-red-900 px-2 rounded-md'>Close</button> 

            {
                images && images.map(image => (
                    <div>
                        <img src={image} className=' w-[800px]' />
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default IsrealHamas