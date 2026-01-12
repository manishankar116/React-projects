import React, { useState } from 'react'
import Loader from './Loader'

const Search = () => {

    const [images, setImages] = useState(null)

    const [search, setSearch] = useState(null)
    const [click, setClick] = useState(false)

    const handleClick = (e) => {
        e.preventDefault();
        fetch(`https://api.unsplash.com/search/photos?page=1&per_page=50&query=${search}&client_id=C9BL4Y5_u0Sx80f5QDcQCHOVW8AgCTh9vBAjUESk2AA`)
        .then(res => res.json())
        .then(data => {setImages(data.results); setSearch(null)})
    }

  return (
    <div>

        <form className=' m-10'>   
            <label for="default-search" className="mb-2 text-sm font-medium text-gray-900 sr-only">Search</label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <svg className="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"/>
                    </svg>
                </div>
                <input type="search" value={search} onChange={e => setSearch(e.target.value)} id="default-search" className="block w-full p-4 pl-10 text-sm focus:outline-none active:outline-none text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-blue-500 focus:border-blue-500" placeholder="Search for images" required />
                <button type="submit" onClick={handleClick} className="text-white absolute right-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2">Search</button>
            </div>
        </form>


        <div className=" flex  flex-wrap justify-center items-center gap-x-6 gap-y-6 ml-5 mr-5 mb-10">
            
            {
                click && !images ? <Loader /> : images &&  images.map(image => (
                    
                <div className='' key={image.id}>
                    <img src={image.urls.small} className=' object-cover rounded-md w-48 h-56 space-x-5 space-y-5' alt={image.alt_description} />
                </div>

                ))
            }
        </div>

    </div>
  )
}

export default Search