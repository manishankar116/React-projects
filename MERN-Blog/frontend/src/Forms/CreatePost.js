import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebase';
import { storage } from '../firebase';
import { ref, getDownloadURL, uploadBytes } from 'firebase/storage';
import {CSpinner} from '@coreui/react'
import Spinner from '../Components/Spinner';


const CreatePost = () => {

    const [title, setTitle] = useState('')
    const [image, setImage] = useState('')
    const [summary, setSummary] = useState('')
    const [description ,setDescription] = useState(''); 
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [status, setStatus] = useState(false);
    const [profile, setProfile] = useState('');
    const [category, setCategory] = useState('');
    const [uid, setuid] = useState('');
    const [click, setClick] = useState(false);
    const [dataStatus, setDataStatus] = useState(false)

    useEffect(() => {
        onAuthStateChanged(auth, async(user) => {
            setUsername(user.displayName)
            console.log(user.uid);
            setProfile(user.photoURL);
            setuid(user.uid);
            setDataStatus(true)
        })
    }, [])

    const handleSubmit = async(e) =>{
        e.preventDefault();
        setClick(true)
        const imageref = ref(storage, `BlogImages/${image.name}`)
        const uploadTask = uploadBytes(imageref, image)
        const time = Date.now()
    
        console.log(image)
        if(dataStatus){
            await uploadTask.then(() => {return  getDownloadURL(imageref)})
            .then(url => {
                axios.post('http://localhost:3001/create', {title, summary, description, username, profile, category, image, url, uid,time})
                .then((res) => {
                    if(res.status === 200){
                        setStatus(true);
                        navigate('/');
                        toast.success('Post Created Successfully')
                    }else{
                        toast.error('Failed to create')
                    }
                })
            })

        }
        else{
            toast.error('Failed to get user detailes')
        }

        
    }

  return (
    <div>
        <section class="bg-white ">
            <div class="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
                <h2 class="mb-4 text-4xl tracking-tight font-mono font-extrabold text-center  ">Create Blog</h2>
                <form onSubmit={handleSubmit} class="space-y-8">
          <div>
              <label for="email" class="block mb-2 text-sm font-medium  ">Title</label>
              <input type="text" value={title} onChange={e => setTitle(e.target.value)} id="email" class="shadow-sm bg-gray-50 border border-gray-300  text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5  dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light focus:outline-blue-400" placeholder="Title of the blog" required />
          </div>
          <div>
            <label for="image" class="block text-sm ">Image</label>

            <input type="file" onChange={e => setImage((e.target.files[0]))} class="block w-full px-3 py-2 mt-2 text-sm  bg-white border border-gray-500 rounded-lg file:bg-gray-200  file:text-gray-900 file:text-sm file:px-4 file:py-1 file:border-none file:rounded-full dark:file:bg-blue-400 dark:file:text-gray-200 dark:text-gray-300 placeholder-gray-400/70 dark:placeholder-gray-500 focus:border-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-40 dark:focus:border-blue-300" />
          </div>
          

        <div class="relative inline-flex">
            <svg class="w-2 h-2 absolute top-0 right-0 m-4 pointer-events-none" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 412 232"><path d="M206 171.144L42.678 7.822c-9.763-9.763-25.592-9.763-35.355 0-9.763 9.764-9.763 25.592 0 35.355l181 181c4.88 4.882 11.279 7.323 17.677 7.323s12.796-2.441 17.678-7.322l181-181c9.763-9.764 9.763-25.592 0-35.355-9.763-9.763-25.592-9.763-35.355 0L206 171.144z" fill="#648299" fill-rule="nonzero"/></svg>
            <select class="border border-gray-300 rounded-full text-gray-600 h-10 pl-5 pr-10 bg-white hover:border-gray-400 focus:outline-none appearance-none" value={category} onChange={e => setCategory(e.target.value)}>
                <option>Choose a Category</option>
                <option value='food'>Food</option>
                <option value='travel'>Travel</option>
                <option value='healthandfitness'>Health and Fitness</option>
                <option value='lifestyle'>Lifestyle</option>
                <option value='fashion'>Fashion</option>
                <option value='beauty'>Beauty</option>
                <option value='personal'>Personal</option>
                <option value='parenting'>Parenting</option>
                <option value='music'>Music</option>
                <option value='bussiness'>Bussiness</option>
                <option value='artanddesign'>Art and Design</option>
                <option value='books'>Books</option>
                <option value='finance'>Finance</option>
                <option value='sports'>Sports</option>
                <option value='news'>News</option>
                <option value='movie'>Movie</option>
                <option value='religion'>Religion</option>
                <option value='political'>Political</option>
                <CSpinner color='green' />

            </select>
        </div>
          <div>
              <label for="subject" class="block mb-2 text-sm font-medium  ">Summery</label>
              <input type="text" value={summary} onChange={e => setSummary(e.target.value)} id="subject" class="block p-3 w-full text-sm  bg-gray-50 rounded-lg border border-gray-300 shadow-sm focus:ring-primary-500 focus:border-primary-500  dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light focus:outline-blue-400" placeholder="Summary not more than 200 words" required />
          </div>
          <div class="sm:col-span-2">
              <label for="message" class="block mb-2 text-sm font-medium ">Description</label>
              <textarea id="message" rows="6" value={description} onChange={e => setDescription(e.target.value)} class="block p-2.5 w-full text-sm  bg-gray-50 rounded-lg shadow-sm border border-gray-300 focus:ring-primary-500 focus:border-primary-500  dark:border-gray-600 dark:placeholder-gray-400  dark:focus:ring-primary-500 dark:focus:border-primary-500 focus:outline-blue-400" placeholder=""></textarea>
          </div>
          <button type="submit" class="py-3 px-5 text-sm bg-blue-500 font-medium text-center text-white rounded-lg bg-primary-700 sm:w-fit  focus:ring-4 focus:outline-none focus:ring-primary-300  dark:hover:bg-primary-700 ">{click && !status ? <Spinner /> : 'Submit'}</button>
      </form>
  </div>
</section>
    </div>
  )
}

export default CreatePost