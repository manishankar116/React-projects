import React, { useEffect, useState } from 'react'
import {useParams} from 'react-router-dom'
import Countries from './Countries'

const Country = () => {

    const {name} = useParams()
    const [country, setCountry] = useState(null)

    const fetchCountry = async() => {
        const response = await fetch(`https://restcountries.com/v3.1/name/${name && name}?fullText=true`) 
        const contries = await response.json()
        setCountry(contries[0]);
    }

    useEffect(() => {
        fetchCountry()
    }, [])

  return (
    <div className=' flex justify-center items-center h-screen bg-gray-100'>
        {
            country ? 
            <div className=' flex gap-9 bg-white p-4 items-center justify-center shadow-lg flex-wrap'>
                <img src={country.flags.png} className=' h-72 w-96 object-fill' />
                <div className=' flex flex-col gap-1 mb-1'>
                    <h1 className=' font-bold text-2xl'><span className=' font-semibold'>{country.name.common} ({country.altSpellings[0]})</span></h1>
                    <p className=' text-sm'>Offical Name <span className=' font-semibold'>{country.name.official}</span></p>
                    <p className=' text-sm'>Capital <span className=' font-semibold'>{country.capital[0]}</span></p>
                    <p className=' text-sm'>Continent <span className=' font-semibold'>{country.continents[0]}</span></p>
                    <p className=' text-sm'>Region <span className=' font-semibold'>{country.region}</span></p>
                    <p className=' text-sm'>Subregion <span className=' font-semibold'>{country.subregion}</span></p>
                    <p className=' text-sm flex gap-2'>Currency <span className=' font-semibold'>{Object.keys(country.currencies).map(curr => {
                        const {name, symbol} = country.currencies[curr]
                        return(<p>{name} ({symbol})</p>)
                    })}</span></p>
                    <p className=' text-sm'>Population <span className=' font-semibold'>{country.population.toLocaleString()}</span></p>
                    <p className=' text-sm'>Time zone <span className=' font-semibold'>{country.timezones[0]}</span></p>
                    <p className=' text-sm'>Latitude and Logitude <span className=' font-semibold'>{country.latlng[0]}, {country.latlng[1]}</span></p>
                    <div className=' flex gap-3'>
                        <a href={country.maps.googleMaps} className=' bg-blue-100 text-blue-700 p-1 rounded-full px-3 text-center'>Google map</a>
                        <a href={country.maps.openStreetMaps} className=' bg-blue-100 text-blue-700 p-1 rounded-full px-3 text-center'>Street map</a> 
                    </div>
                </div>
            </div> : 'Loading......'
        }
    </div>
  )
}

export default Country