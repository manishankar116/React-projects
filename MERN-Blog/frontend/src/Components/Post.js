import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {useParams} from 'react-router-dom';
import { toast } from 'react-hot-toast';
import Spinner from './Spinner';

const Post = () => {

  const [data, setData] = useState('');
  const [status, setStatus] = useState(false)
  const {id} = useParams()
  console.log(id);

  useEffect(() => {
    axios.post('http://localhost:3001/post', {id}).then(res => {
      if(res.status === 200){
        setData(res.data)
        console.log(res.data);
      }else{
        toast.error('Failed to get blog')
      }
    })
    .then(setStatus(true))
  }, [id])

  return (
    <div>

          {status ? <div class="max-w-screen-lg mx-auto">
            <main class="mt-10">

              <div class="mb-4 md:mb-0 w-full mx-auto relative">
                <div class="px-4 lg:px-0">
                  <h2 class="text-4xl font-semibold text-gray-800 leading-tight">
                    {data.title}
                  </h2>
                  <p
                    
                    class="py-2 text-green-700 inline-flex items-center justify-center mb-2"
                  >
                    {data.category}
                  </p>
                </div>

                <img src={data.url} alt='...' class="w-full  object-cover lg:rounded"/>
              </div>

        <div class="flex flex-col lg:flex-row lg:space-x-12">

          <div class="px-4 lg:px-0 mt-12 leading-relaxed w-full lg:w-3/4">

            <p class="pb-6 text-gray-700 font-semibold">{data.summary}</p>

            <p class="pb-6 text-black text-justify ">{data.description}</p>

          </div>


        </div>
      </main>

    </div> : <div className=' flex h-screen justify-center items-center'><Spinner /></div>}
        
    </div>
  )
}

export default Post