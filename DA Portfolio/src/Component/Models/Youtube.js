import React from 'react'
import one from '../../asserts/Youtube/one.jpg'
import two from '../../asserts/Youtube/two.jpg'
import three from '../../asserts/Youtube/three.jpg'
import four from '../../asserts/Youtube/four.jpg'
import five from '../../asserts/Youtube/five.jpg'
import six from '../../asserts/Youtube/six.jpg'
import seven from '../../asserts/Youtube/seven.jpg'
import eight from '../../asserts/Youtube/eight.jpg'


const Youtube = ({onClose}) => {
    const images = [one, two, three, four, five, six, seven, eight]
  return (
    <div className='  fixed  inset-0 bg-white p-5 bg-opacity-30 backdrop-blur-sm flex justify-center items-center flex-col'>
        <div className=' min-h-screen overflow-y-auto'>
            <button onClick={onClose} className=' fixed mt-5 bg-red-100 text-red-900 px-2 rounded-md'>Close</button> 

            {
                images.map(image => (
                    <div className=' '>
                        <img className=' w-[800px]' src={image} alt='dch' />

                    </div>
                ))
            }
        </div>

    </div>
  )
}

export default Youtube