import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Moment from 'react-moment';
import { useNavigate } from 'react-router-dom';
import Spinner from './Spinner';

const HomePage = () => {

    const [data, setData] = useState('');
    const [status, setStatus] = useState(false);
    const navigate = useNavigate();

    const fetchData = () => {
        axios.get('http://localhost:3001/read')
        .then(res => {setData(res.data.reverse())})
        .then(() => setStatus(true))
    }

    const handleClick = async(id) => {
        console.log(id); 
        navigate(`/post/${id}`)

    }

    useEffect(() => {
        fetchData();
    }, [])


  return (
    <div className=''>
    
        {
            status ? data &&  data.map(post => (
                <div className="cardmain  lg:flex lg:ml-28 lg:mt-10" onClick={() => handleClick(post._id)}>
                    <div className="homecard  lg:h-full lg:w-48   flex-none bg-cover rounded-t lg:rounded-t-none lg:rounded-l text-center overflow-hidden" title="Woman holding a mug">
                        <img className=' h-56 w-48 object-cover hover:scale-110 duration-200'   src={post.url} alt='' />
                    </div>
                    <div className="border-r  border-b border-l border-grey-light lg:border-l-0 hover:shadow-md duration-150 lg:border-t lg:border-grey-light bg-white rounded-b lg:rounded-b-none lg:w-[500px] lg:rounded-r p-4 flex flex-col justify-between leading-normal">
                        <div className="mb-5">
                            <p className="text-sm text-grey-dark bg-gray-300 mb-3 w-max px-2 py-1 rounded-2xl flex items-center">

                                {post.category}
                            </p>
                            <div className="text-black font-bold text-lg mb-2 w-[450px] font-sans">{post.title}</div>
                            <p className=" text-gray-500 text-md font-sans w-[450px] break-words">{(post.summary).slice(0, 110)}...</p>
                        </div>
                        <div className="flex items-center">
                            <img className="w-10 h-10 rounded-full mr-4 object-cover" src={post.profile} alt="Avatar of Jonathan Reinink" />
                            <div className="text-sm">
                                <p className="text-gray-600 leading-none">{post.username}</p>
                                <p className=" text-gray-600"><Moment to={post.time} /></p>
                            </div>
                        </div>
                    </div>
                   
                </div>
            )) : <p className=' justify-center items-center h-[90vh] flex'><Spinner /></p>
        }

    </div>

    
  )
}

export default HomePage;