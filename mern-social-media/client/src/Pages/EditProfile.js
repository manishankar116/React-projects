import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'

const EditProfile = () => {
    const [user, setUser] = useState(null)
    const [firstname, setFirstname] = useState(null)
    const [lastname, setLastname] = useState(null);
    const [newProfile,setNewProfile] = useState(null)
    const [profileData, setProfileData] = useState(null);
    const [status, setStatus] = useState(false)
    const [click, setClick] = useState(false)


    const {userId} = useParams();
    const navigate = useNavigate()

    if(newProfile){
        const reader = new FileReader();
    
        reader.onloadend = () => {
          const base64 = reader.result;
          setProfileData(base64);
        };
        reader.readAsDataURL(newProfile);
    
    }

    const update = async() => {
        setClick(true)
        if(profileData === null){
            await axios.post('https://social-media-server-weld.vercel.app/update-profile', {userId, firstname, lastname})
            .then((res) => {
                setStatus(true)
                localStorage.removeItem('socio')
                localStorage.setItem('socio', res.data)
                navigate(`/user/${userId}`)
                toast.success('Updated Successfully')

            })
        }

        await axios.post('https://social-media-server-weld.vercel.app/update-profile', {userId, firstname, lastname, profileData})
        .then((res) => {
            setStatus(true)
            localStorage.removeItem('socio')
            localStorage.setItem('socio', res.data)
            navigate(`/user/${userId}`)
            toast.success('Updated Successfully')

        })
    }

    const fetchUpdateUser = async() => {
        await axios.get(`https://social-media-server-weld.vercel.app/fetch-update-user/${userId}`)
        .then(res => {
            setUser(res.data)
            setFirstname(res.data.firstname)
            setLastname(res.data.lastname)
        })
    }

    const deleteAccount = () => {
        axios.post('https://social-media-server-weld.vercel.app/delete-account',{userid : user._id})
        .then(res => {
            if(res === true){
                localStorage.removeItem('socio')
                navigate('/register')
                toast.success('Deleted Successfully')
                
            }
        })
    }

    useState(() => {
        fetchUpdateUser();
    }, [])

  return (
    <div>
    {   user ? 
        <section className="py-40 bg-gray-100  bg-opacity-50 h-full">
            <div className="mx-auto container max-w-2xl md:w-3/4 shadow-md">
                <div className="bg-gray-100 p-4 border-t-2 bg-opacity-5 border-indigo-400 rounded-t">
                <div className="max-w-sm mx-auto md:w-full md:mx-0">
                    <div className="inline-flex items-center space-x-4">
                    <img
                        className="w-10 h-10 object-cover rounded-full"
                        alt="User avatar"
                        src={user?.profileUrl}
                    />

                    <h1 className="text-gray-600">{user?.firstname} {user?.lastname}</h1>
                    </div>
                </div>
                </div>
                <div className="bg-white space-y-6">
                <div className="md:inline-flex space-y-4 md:space-y-0 w-full p-4 text-gray-500 items-center">
                    <h2 className="md:w-1/3 max-w-sm mx-auto">Account</h2>
                    <div className="md:w-2/3 max-w-sm mx-auto">
                    <label className="text-sm text-gray-400">Email</label>
                    <div className="w-full inline-flex border">
                        <div className="pt-2 w-1/12 bg-gray-100 bg-opacity-50">
                        <svg
                            fill="none"
                            className="w-6 text-gray-400 mx-auto"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            stroke-width="2"
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                        </svg>
                        </div>
                        <input
                        type="email"
                        className="w-11/12 focus:outline-none focus:text-gray-600 p-2"
                        placeholder={user?.mail}
                        disabled
                        />
                    </div>
                    </div>
                </div>

                <hr />
                <div className="md:inline-flex  space-y-4 md:space-y-0  w-full p-4 text-gray-500 items-center">
                    <h2 className="md:w-1/3 mx-auto max-w-sm">Personal info</h2>
                    <div className="md:w-2/3 mx-auto max-w-sm space-y-5">
                    <div>
                        <label className="text-sm text-gray-400">Full name</label>
                        <div className="w-full inline-flex border">
                        <div className="w-1/12 pt-2 bg-gray-100">
                            <svg
                            fill="none"
                            className="w-6 text-gray-400 mx-auto"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            >
                            <path
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                stroke-width="2"
                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                            </svg>
                        </div>
                        <input
                            type="text"
                            className="w-11/12 focus:outline-none focus:text-gray-600 p-2"
                            value={firstname}
                            onChange={e => setFirstname(e.target.value)}    
                        />
                        </div>
                    </div>
                    <div>
                        <label className="text-sm text-gray-400">Lastname</label>
                            <div className="w-full inline-flex border">
                            <div className="pt-2 w-1/12 bg-gray-100">
                                <svg
                                fill="none"
                                className="w-6 text-gray-400 mx-auto"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                >
                                <path
                                    stroke-linecap="round"
                                    stroke-linejoin="round"
                                    stroke-width="2"
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                                </svg>
                            </div>
                        <input
                            type="text"
                            className="w-11/12 focus:outline-none focus:text-gray-600 p-2"
                            value={lastname}
                            onChange={e => setLastname(e.target.value)}
                        />
                        </div>
                    </div>
                    </div>
                </div>

                <hr />
                <div className="md:inline-flex w-full space-y-4 md:space-y-0 p-8 text-gray-500 items-center">
                <h2 className="md:w-1/3 mx-auto max-w-sm">Update Profile</h2>

                    <div className="flex items-center space-x-6">
                        <div className="shrink-0">
                            <img id='preview_img' className="h-16 w-16 object-cover rounded-full" src={profileData ? profileData : user?.profileUrl} alt="Current profile photo" />
                        </div>
                            <label className="block">
                            <span className="sr-only">Change profile photo</span>
                            <input type="file" onChange={e => setNewProfile(e.target.files[0])} className="block w-full text-sm text-slate-500
                                file:mr-4 file:py-2 file:px-4
                                file:rounded-full file:border-0
                                file:text-sm file:font-semibold
                                file:bg-slate-100 file:text-black
                                hover:file:bg-violet-100
                            "/>
                            </label>
                        </div>

                    <div className="md:w-3/12 text-center md:pl-6">

                    </div>
                </div>

                <hr />
                <div className="w-full p-4 text-right text-gray-500">
                    <button disabled={click && !status ? true : false} className=' mr-10 bg-black p-1 px-2 text-white rounded-md' onClick={update}>{click && !status ? 'Updating...' : 'Update'}</button>
                    <button className=' mr-10 bg-red-700 p-1 px-2 text-white rounded-md'onClick={deleteAccount}>Delete Account</button>
                </div>
                </div>
            </div>
        </section>
    : <p className=' flex justify-center items-center h-screen'>Loading</p>}
    </div>
  )
}

export default EditProfile