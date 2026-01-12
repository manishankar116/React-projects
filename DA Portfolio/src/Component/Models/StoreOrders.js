import React from 'react'
import one from '../../asserts/Store Orders/one.jpg'
import two from '../../asserts/Store Orders/two.jpg'
import three from '../../asserts/Coffee Shop Sales/three.jpg'
import four from '../../asserts/Store Orders/four.jpg'
import five from '../../asserts/Store Orders/five.jpg'
import six from '../../asserts/Store Orders//six.jpg'
import seven from '../../asserts/Store Orders/seven.jpg'
import eight from '../../asserts/Store Orders/eight.jpg'
import nine from '../../asserts/Store Orders/nine.jpg'
import ten from '../../asserts/Store Orders/ten.jpg'
import eleven from '../../asserts/Store Orders/eleven.jpg'
import twelve from '../../asserts/Store Orders/twelve.jpg'
import thirteen from '../../asserts/Store Orders/thirteen.jpg'
import fourteen from '../../asserts/Store Orders/fourteen.jpg'
import fifteen from '../../asserts/Store Orders/fifteen.jpg'
import sixteen from '../../asserts/Store Orders/sixteen.jpg'
import seventeen from '../../asserts/Store Orders/seventeen.jpg'
import eighteen from '../../asserts/Store Orders/eighteen.jpg'
import nineteen from '../../asserts/Store Orders/ninteen.jpg'
import twenty from '../../asserts/Store Orders/twenty.jpg'
import twentyone from '../../asserts/Store Orders/twentyone.jpg'
import twentytwo from '../../asserts/Store Orders/twentytwo.jpg'
import twentythree from '../../asserts/Store Orders/twentythree.jpg'

const StoreOrders = ({onClose}) => {

    const images = [
        'https://drive.google.com/file/d/1omx1abFLVzlK1bWOb5NPAdBwPQBprEYB/view?usp=sharing',
        'https://drive.google.com/file/d/1sxJcrpquL5bEBzj8gXwgfaE_AeTcUGJq/view?usp=sharing',
        'https://drive.google.com/file/d/1RrWwkvbsbx5qOqAuAVfHHjPwOe48Bo6a/view?usp=sharing',
        'https://drive.google.com/file/d/13a4yyoPNzmQ8spLqh3STFWf-wHFIB1Gx/view?usp=sharing',
        'https://drive.google.com/file/d/1a1Qh5c0OqEoXryOxDem3MLCTZjjhCjua/view?usp=sharing',
        'https://drive.google.com/file/d/1oO_vz_OiyGOokfTv3wP2VIJQafZVPbSV/view?usp=sharing',
        'https://drive.google.com/file/d/1rPjfma823ITL4_CYqRDRnWmjH1eNLqj7/view?usp=sharing',
        'https://drive.google.com/file/d/1nKTQWuLtc_d_3Lw0JB6TydgU7jqfoO5n/view?usp=sharing',
        'https://drive.google.com/file/d/1mOSrv5YApQ8-u_DgqaY2HC07EETKvk43/view?usp=sharing',
        'https://drive.google.com/file/d/1gUyVSP0fIKNsPYgbrCf_ymak2i8N3ZLi/view?usp=sharing',
        'https://drive.google.com/file/d/17iljnpaCurppEMnEoqCPaNE0G7KcqxeK/view?usp=sharing',
        'https://drive.google.com/file/d/1OUYPUwImyV0ZrOR8JUE6RAwNWFxVFcOS/view?usp=sharing',
        'https://drive.google.com/file/d/1Uarr-1BYPZCtugDJucsbnOBHPnngmnfe/view?usp=sharing',
        'https://drive.google.com/file/d/1N0qTa9sOceB2c52JA26LOpNhfcDFzpoY/view?usp=sharing'
    ]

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

export default StoreOrders