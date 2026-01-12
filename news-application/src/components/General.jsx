import React, {useState, useEffect} from 'react'
import axios from 'axios';

const General = () => {

    const [generalData, setGeneralData] = useState([]);

    useEffect(() => {
        axios.get('https://newsapi.org/v2/top-headlines?country=in&category=general&apiKey=af7b5d04eefe499f8ae794c21cfabcdf')
      .then(response => {
        setGeneralData(response.data.articles);
        console.log(response.data.articles)
      })
      .catch(error => {
        console.log(error); 
      });
    }, []);

  return (
    <div className=' flex flex-col bg-gray-200'>
    
      <h1 className=' font-bold text-3xl flex ml-36 mt-10'>General</h1>
      <div className=' flex flex-wrap justify-evenly gap-y-10 mt-10'>
      
      {
        generalData &&  generalData.map(article => {
              return(
                      
                      <div class="w-[400px] bg-white border border-gray-200 rounded-lg shadow flex flex-wrap justify-center  text-black ">
                          
                            <img class="rounded-t-lg w-[400px] h-[250px] object-cover" src={
                                article.urlToImage !== null ? article.urlToImage : <p>Image not Found</p>
                            } alt="" />
                
                          <div class="p-5">
                              
                                <h5 class="mb-2 text-xl font-semibold tracking-tight text-black ">{article.title}</h5>
                              
                              <p class="mb-3 font-normal ">{article.description}</p>
                              <a href={article.url} class="inline-flex items-center px-3 py-2 text-sm font-medium text-center  rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600  dark:focus:ring-blue-800 text-white">
                                  Read more
                                  <svg aria-hidden="true" class="w-4 h-4 ml-2 -mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                              </a>
                          </div>
                      </div>

              )
          })
      }
  </div>
    </div>
  )
}

export default General;