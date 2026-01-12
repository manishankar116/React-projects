import React from 'react'
import { useNavigate } from 'react-router-dom';

const Reciepe = ({data}) => {

    const navigate = useNavigate()

    const handledetails = async(href) => {
        const id = href.split('/')[6].split('?')[0];
        await navigate(`/${id}`)
        console.log(id);
        
    }
    
  return (
    <div>
        <div className="rounded overflow-hidden shadow-lg w-[300px]">
            <a href="#"></a>
            <div className="relative"><a href="#">
                    <img className=" w-full h-48 object-cover"
                        src={data?.recipe.image}
                        alt="Sunset in the mountains" />
                    <div
                        className="hover:bg-transparent transition duration-300 absolute bottom-0 top-0 right-0 left-0  ">
                    </div>
                </a>
                <a href="#">
                    <div
                        className="text-xs absolute top-0 right-0 bg-pink-800 px-2 py-1 text-white mt-3 mr-3 ">
                        {data?.recipe.mealType[0]}
                    </div>
                </a>
            </div>
            <div className="px-6 py-1 mb-auto">
                <p onClick={() => handledetails(data?._links?.self.href)}
                    className="font-medium text-base  hover:text-pink-600 cursor-pointer transition duration-500 ease-in-out inline-block">{data?.recipe.label}
                </p>

            </div>
            <div className="px-6 py-1 flex flex-row items-center justify-between text-sm bg-gray-300">
                <span className=' flex gap-x-2 h-full items-center'>
                    <img src='https://cdn-icons-png.flaticon.com/128/3416/3416094.png' alt='time' className=' w-3 h-full' />
                    <p className=' text-xs'>{data?.recipe.totalTime} mins</p>
                </span>

                <span className=' flex gap-x-1 h-full items-center'>
                    <img src='https://cdn-icons-png.flaticon.com/128/484/484167.png' alt='time' className=' w-3 h-full' />
                    <p className=' text-xs'>{data?.recipe.cuisineType[0]}</p>
                </span>
                
                
            </div>
        </div>
    </div>
  )
}

export default Reciepe