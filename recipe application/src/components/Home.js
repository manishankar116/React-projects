import React, { useState } from 'react'
import { biriyani } from '../biriyani'
import Reciepe from './Reciepe'
import axios from 'axios';
import toast from 'react-hot-toast';

const Home = () => {

    const [food, setFood] = useState(null)
    const [foods, setFoods] = useState(null)
    const [click, setClick] = useState(false)

    const handleSearch = async(e) => {
        e.preventDefault();
        if(!food){
            toast.error('Food Item required')
        }
        setClick(true)
        axios.get(`https://api.edamam.com/api/recipes/v2?type=public&q=${food}&app_id=dd637312&app_key=%20f06b0e1a48ac761d9549895aef1c5f7f%09`)
        .then(res => {
            setFoods(res.data)
        })
    }
  return (
    <div>
        <div class="relative flex w-screen justify-center items-center mt-7 mb-7 ">
            <div className=' flex w-[400px]'>
                <input
                    type="search"
                    value={food} onChange={e => setFood(e.target.value)}
                    class="relative m-0 -me-0.5 block flex-auto rounded-s border border-solid border-neutral-200 bg-transparent bg-clip-padding px-3 py-[0.25rem] text-base font-normal leading-[1.6] text-surface outline-none transition duration-200 ease-in-out placeholder:text-neutral-500 focus:z-[3] focus:border-primary focus:shadow-inset focus:outline-none motion-reduce:transition-none dark:border-white/10 dark:text-white dark:placeholder:text-neutral-200 dark:autofill:shadow-autofill dark:focus:border-primary"
                    placeholder="Search for biriyani, chiken, etc..."
                    aria-label="Search for biriyani, chiken, etc..."
                    id="exampleFormControlInput3"
                    aria-describedby="button-addon3" />
                <button onClick={handleSearch}
                    class="z-[2] inline-block bg-pink-500 rounded-e border-2 border-primary px-6 pb-[6px] pt-2 text-xs font-medium uppercase leading-normal text-primary transition duration-150 ease-in-out hover:border-primary-accent-100 hover:bg-primary-50/50 hover:text-primary-accent-300 focus:border-primary-600 focus:bg-primary-50/50 focus:text-primary-600 focus:outline-none focus:ring-0 active:border-primary-700 active:text-primary-700  "
                    data-twe-ripple-init
                    data-twe-ripple-color="white"
                    type="button"
                    id="button-addon3">
                    Search
                </button>
            </div>
        </div>

        <div className=' flex flex-wrap gap-3 w-screen justify-center items-center'>
            {
                foods ? foods?.hits?.map((rec, i) => (
                    <div key={i}>
                        <Reciepe data={rec} />
                    </div>
                )) : <p className=' font-semibold flex w-sceen h-screen justify-center items-center'>{click && !foods ? 'Getting Recipes. Please hold on..' : 'Search for an item'}.</p>
            }
        </div>
    </div>
  )
}

export default Home