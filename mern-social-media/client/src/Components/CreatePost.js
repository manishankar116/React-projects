import axios, { Axios } from 'axios'
import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {

  const [description, setDescription] = useState(null)
  const [image, setImage] = useState(null);
  const [base64String, setBase64String] = useState(null);
  const [status, setStatus] = useState(false)
  const navigate = useNavigate()
  const [click, setClick] = useState(false)

  const handleImageChange  = async(e) => {
    setImage(e.target.files[0])

    

  }


  if(image){


    const reader = new FileReader();

    reader.onloadend = () => {
      const base64 = reader.result;
      setBase64String(base64);
    };
    reader.readAsDataURL(image);

  }

  const handlePost = async() => {
    if(!description) toast.error('Post required')
    else{
      setClick(true)
      const token =  localStorage.getItem('socio')
      await axios.post('https://social-media-server-weld.vercel.app/createpost', {token, description, base64String})
      .then(res => {
        setStatus(true)
        if(res.data === 'Created Successfully'){
          toast.success(res.data)
          navigate('/')
        }
        else if(res.data === 'Falied to create') {toast.error(res.data); setStatus(false); setClick(false)}
        else {toast.error(res.data); setStatus(false); setClick(false)}
      })
    }
  }

  return (
    <div className=' flex flex-col justify-center items-center w-full h-screen sm:mx-4 lg:mx-0'>
        <div className=' w-[350px]'>
          <div className=' flex flex-col justify-center items-center' >
            <h2 className=' mb-3 font-bold text-lg'>Create Post</h2>
            <textarea value={description} onChange={e => setDescription(e.target.value)} name='post' rows='4' cols='45' placeholder='Write your post...' className=' border border-black outline-none rounded-md mb-5' />
            <div className="rounded-md border border-black bg-gray-50 p-2 shadow-md w-full">
              <label htmlFor="upload" className="flex flex-col items-center gap-2 cursor-pointer">
                <img src={image ? base64String : 'https://cdn-icons-png.flaticon.com/128/739/739249.png'} width='30' height='30' />
                <span className="text-gray-600 font-medium">Upload Image</span>
              </label>
              <input onChange={handleImageChange} id="upload" type="file" className="hidden" />
            </div>
            <button disabled={click && !status ? true : false} onClick={handlePost} className=' w-full bg-black mt-4 rounded-md text-white py-2'>{click && !status ? 'Posting...' : 'Post'}</button>
          </div>
        </div>
    </div>
  )
}

export default CreatePost