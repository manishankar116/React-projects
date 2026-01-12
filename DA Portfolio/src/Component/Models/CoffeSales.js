import React from 'react'
import one from '../../asserts/Coffee Shop Sales/one.jpg'
import two from '../../asserts/Coffee Shop Sales/two.jpg'
import three from '../../asserts/Coffee Shop Sales/three.jpg'
import four from '../../asserts/Coffee Shop Sales/four.jpg'
import five from '../../asserts/Coffee Shop Sales/five.jpg'
import six from '../../asserts/Coffee Shop Sales/six.jpg'
import seven from '../../asserts/Coffee Shop Sales/seven.jpg'
import eight from '../../asserts/Coffee Shop Sales/eight.jpg'
import nine from '../../asserts/Coffee Shop Sales/nine.jpg'


export const CoffeSales = ({onClose}) => {

    const images = [
        'https://drive.google.com/file/d/19fIsP6PX0n5LwoinE7U1acWqsMYmMdHE/view?usp=sharing',
        'https://drive.google.com/file/d/17NaBRzXWtHiZ9kCktkukcsKESRfM4p1X/view?usp=sharing',
        'https://drive.google.com/file/d/17aYFaiM2xenFbYvVbGus1Dni6xmPn4jp/view?usp=sharing',
        'https://drive.google.com/file/d/1A_Waprp2ODOlHpo33LHip_69QoFdwo5O/view?usp=sharing',
        'https://drive.google.com/file/d/1SqhDs115uDJsYksDq7VNR6L00rpWidMR/view?usp=sharing',
        'https://drive.google.com/file/d/1kG37bh_uMwIHMHOIFqgee0KRpqEbSthh/view?usp=sharing',
        'https://drive.google.com/file/d/1QsdhoezTWkpXfKdm9r_Ega8ww99VKo6c/view?usp=sharing',
        'https://drive.google.com/file/d/1TVF35AAG6uHleb2c8ktunxY5hyE_vaaj/view?usp=sharing',
        'https://drive.google.com/file/d/1R6lH707hkTrPCSXeUlYmAmeED_LFoapL/view?usp=sharing'

    ]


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
