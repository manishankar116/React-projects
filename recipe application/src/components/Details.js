import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import '../details.css'


const Details = () => {
    const {id} = useParams()
    const [info, setInfo] = useState(null)
    const reqUrl = `https://api.edamam.com/api/recipes/v2/${id && id}?type=public&app_id=dd637312&app_key=%20f06b0e1a48ac761d9549895aef1c5f7f`

    useEffect(() => {
      id && axios.get(reqUrl)
      .then(res => {
        setInfo(res.data)
        console.log(res);
        
      })
    }, [])
    
        
  return (
    <div className="bg-[#f5e8de] min-h-screen flex items-center justify-center text-sm font-sans">
      <div className="bg-white rounded-lg shadow-md max-w-2xl p-6 ml-5 lg:ml-0">
        <img
          src={info?.recipe?.image}
          alt="recipe"
          className="w-full rounded-lg mb-4 h-72 object-cover"
        />
        <h1 className=" text-2xl  font-bold mb-2 flex flex-wrap text-pink-700">{info?.recipe?.label} <p className=' text-sm flex items-center text-gray-600'> ({info?.recipe?.mealType[0]})</p></h1>

        <div className=' bg-pink-100 mb-2 p-1 gap-2 rounded-lg'>
          <span className=' flex gap-2'>
            <img src='https://cdn-icons-png.flaticon.com/128/484/484167.png' alt='location' className=' w-4 object-cover ml-3' />
            <p className=' font-semibold'>{info?.recipe?.cuisineType[0]} {info?.recipe?.label}</p>
          </span>
          <span className=' flex gap-2 ml-3'>
            {
              info?.recipe?.dietLabels.map((label, index) => (
                <p className=' bg bg-white text-pink-600 text-xs  font-semibold w-fit p-1 px-2 rounded-full mt-2' key={index}>{label}</p>
              ))
            }
          </span>
        </div>

        <div className="bg-pink-100 p-4 rounded-lg mb-6">
          <h2 className="font-semibold">Preparation time</h2>
          <p>Total: Approximately {info?.recipe?.totalTime} minutes</p>
        </div>

        <h2 className="text-2xl font-bold mb-3 text-pink-700">Ingredients</h2>
        <ul className="list-disc pl-5 mb-6">
          {
            info?.recipe?.ingredientLines?.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))
          }
        </ul>


        <h2 className="text-2xl font-bold mb-3 text-pink-700">Nutrition</h2>
        <table className="w-[350px] text-left text-brown-600 ml-2 mr-2 lg:ml-7 lg:mr-0">
          <tbody className=''>

            <tr className=" border-b border-gray-500">
              <td className="py-2 font-semibold">Calories</td>
              <td className="py-2 text-right font-semibold">{Math.floor(info?.recipe?.calories)}</td>
            </tr>
            {
              info?.recipe?.digest?.map((nut, i) => (
                <tr className=" border-b border-gray-500">
                  <td className="py-2 font-semibold">{nut.label}</td>
                  <td className="py-2 text-right font-semibold">{Math.floor(nut.total)} {nut.unit}</td>
                </tr>
              ))
            }

          </tbody>
        </table>

        
        <h2 className="text-2xl font-bold mb-3 mt-4 text-pink-700">Health Diet</h2>

        <div className=' max-w-2xl flex flex-wrap gap-2'>
        {
          info?.recipe?.healthLabels?.map(label => (
            
            <p className=' bg-pink-100 text-pink-500 w-fit p-1 px-2 rounded-full'>{label}</p>
            
          ))
        }
        </div>
      </div>
    </div>
  )
}

export default Details