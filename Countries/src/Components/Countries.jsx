import axios from 'axios'
import React, { useEffect, useState } from 'react'
import {useNavigate} from 'react-router-dom'

const Countries = () => {

    const [data, setData] = useState([])
    const navigate = useNavigate()
    const [search, setSearch] = useState('')


  const fetchCountries =   async() => {
    const response = await fetch('https://restcountries.com/v3.1/all') 
    const contries = await response.json()
    setData(contries);
    
  }

  const handleCountry = (name) => {
    navigate(`/${name}`)
  }

    useEffect(() => {
        fetchCountries()
    }, [])

  return (
    <div className=' bg-slate-100'>
    <div className=' pt-5 mb-5 ml-14'>
        <input type='text' className=' w-72 outline-none border border-blue-500 h-10 rounded-lg pl-2' placeholder='Search for country...' value={search} onChange={e => setSearch(e.target.value)} />
    </div>
    <div className=' flex flex-wrap justify-center gap-10 '>

        {
            data ?
            data.filter((coun) => coun.name.common.toLowerCase().includes(search.toLowerCase()))
            .map((country, index) => (
                <div class="w-full max-w-xs overflow-hidden bg-white rounded-lg shadow-lg hover:translate-y-4 transition" key={index} onClick={() => handleCountry(country.name.common)}>
                    <img class="object-cover w-full h-44" src={country.flags.png} alt="avatar" />

                    <div class="py-5 ml-5">
                        <p class=" text-xl font-bold text-gray-800" >{country.name.common}</p>
                        <span class="text-sm text-gray-700 font-normal">Capital <span className=' font-semibold'>{country.capital}</span></span>
                        <p className=' text-sm '>Continent <span className=' font-semibold'>{country.continents[0]}</span> </p>

                    </div>
                </div>
            )) : 'Loading...'
        }
    </div>
    </div>

  )
}

export default Countries 