import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Oval } from 'react-loader-spinner'
import { Fade } from 'react-reveal'


const Feed = () => {

    const [data, setData] = useState()
    const [searchContent, setSearchContent] = useState('');
    const [search, setSearch] = useState('')


    const fetchData = () => {
        axios.get(`https://newsapi.org/v2/top-headlines?country=in&apiKey=af7b5d04eefe499f8ae794c21cfabcdf`, {
            cors: {
                "Access-Control-Allow-Origin": "*",
                "Access-Control-Allow-Headers": "Content-Type"
            }
        })
        .then(response => setData(response.data.articles))
    }

    const handleEnter = (e) => {
        if(e.key === 'Enter'){
            setData(null);
            setSearchContent(search)
            axios.get(`https://newsapi.org/v2/everything?q=${search}&apiKey=af7b5d04eefe499f8ae794c21cfabcdf`, {
                cors: {
                    "Access-Control-Allow-Origin": "*",
                    "Access-Control-Allow-Headers": "Content-Type"
                }
            })
            .then(res => setData(res.data.articles))
        }
    }

    useEffect(() => {
        fetchData()
    }, [])


  return (
    <div>
  <div className="container my-16 mx-auto md:px-6 scroll-smooth">
    <section className="mb-32">
        <div class="mx-auto max-w-md">

            <form class="relative mx-auto w-max">
                <input type="search" 
                    value={search} onChange={e => setSearch(e.target.value)}
                    onKeyDown={handleEnter}
                    className="peer cursor-pointer relative z-10 h-12 w-12 rounded-full border bg-transparent pl-12 outline-none focus:w-full focus:cursor-text focus:border-lime-300 focus:pl-16 focus:pr-4" />
                    <svg xmlns="http://www.w3.org/2000/svg" class="absolute inset-y-0 my-auto h-8 w-12 border-r border-transparent stroke-gray-500 px-3.5 peer-focus:border-lime-300 peer-focus:stroke-lime-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
                    </svg>
            </form>
        </div>
        
 
      <h2 className="mb-12 text-center text-3xl mt-6 font-bold">{!searchContent ? 'Latest News' : searchContent}</h2>

      <div className="grid gap-6 lg:grid-cols-3">

      {
        
        data ? data.map(news => (
            <div>
            
            <Fade bottom>
                <div
            className="zoom relative overflow-hidden rounded-lg bg-cover bg-no-repeat shadow-lg dark:shadow-black/20"
            data-te-ripple-init
            data-te-ripple-color="light">
            <img
                src={news.urlToImage}
                alt='news'
                className=" w-full align-middle h-52 object-fill hover:scale-y-110 transform duration-300" />
            <a href={news.url}>
                <div
                className="absolute top-0 right-0 bottom-0 left-0 h-full w-full overflow-hidden bg-[hsla(0,0%,0%,0.4)] bg-fixed">
                <div className="flex h-full items-end justify-start">
                    <div className="m-6 text-white">
                    <h5 className="mb-3 text-lg font-bold">{news.title}</h5>
                    <p>
                        <small
                        >Published on<u> {news.publishedAt}</u> by {news.author}</small
                        >
                    </p>
                    </div>
                </div>
                </div>
                <div
                className="absolute top-0 right-0 bottom-0 left-0 h-full w-full overflow-hidden bg-fixed transition duration-300 ease-in-out hover:bg-[hsla(0,0%,99%,0.15)]"></div>
            </a>
            </div>
            </Fade>
            </div>

            
            
        )) : <div className=' flex justify-center items-center w-screen h-64'><Oval 
                height={50}
                width={50}
                color='black'
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
                ariaLabel='oval-loading'
                secondaryColor=""
                strokeWidth={3}
                strokeWidthSecondary={3}

            />
            </div>
      }


      </div>
    </section>
  </div>
    </div>
  )
}

export default Feed