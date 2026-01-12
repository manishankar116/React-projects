import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Home = () => {

    const [data, setData] = useState([])

    const getData = () => {
        const url = 'https://api.themoviedb.org/3/search/movie?query=nenu%20local&include_adult=true&language=en-US&page=1';
        const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJhZjUyMDlmMDk4ZTQ4MmY4MzRmYmQxZGM4MTlhMzMwOSIsInN1YiI6IjY1NDFmNmYzOGRlMGFlMDEzYWQxMjU3ZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Or6CwGU8v4ysJ-O4EMN8MiWBRGphCH-23dksTrS4ur4'
        }
    }
    
    fetch(url, options)
    .then(res => res.json())
    .then(json => console.log(json))
    .catch(err => console.error('error:' + err));
    }

    useEffect(() => {
        getData()
    }, [])

  return (
    <div>
 
    </div>
  )
}

export default Home