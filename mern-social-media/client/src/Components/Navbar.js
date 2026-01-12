import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'


const Navbar = ({user}) => {
    const [isOpen, setIsOpen] = useState(false)
    const navigate = useNavigate()

    const handleToogle = () => {
        setIsOpen(!isOpen);

    }
    const handleLogout = () => {
        localStorage.removeItem('socio');
        navigate('/login')
        toast.success('Logout successfull')

    }

  return (
    <div className=' '>
<header
    className="fixed inset-x-0 top-0 mx-auto w-full max-w-screen-md border border-gray-100 bg-white py-3 shadow backdrop-blur-lg md:top-6 md:rounded-3xl lg:max-w-screen-lg">
    <div className="px-4">
        <div className="flex items-center justify-between">
            <div className="flex shrink-0">
                <p className=' font-bold'>Socio</p>
            </div>
            <div className=" md:flex md:items-center md:justify-center md:gap-5">
                <a aria-current="page"
                    className="inline-block rounded-lg px-2 py-1 text-sm font-medium text-gray-900 transition-all duration-200 hover:bg-gray-100 hover:text-gray-900"
                    href="/createpost">Create Post</a>
                
            </div>
            <div className="flex items-center justify-end gap-3">
                <img src='https://cdn-icons-png.flaticon.com/128/1827/1827504.png' width='25' height='25' />
                <img onClick={handleToogle} src='https://cdn-icons-png.flaticon.com/128/1144/1144760.png' width='25' height='25' />
                {
                    isOpen ?
                    <div className=' absolute mt-28 bg-white p-2 transition duration-200'>
                        <a href={`/user/${user}`} className=' cursor-pointer mb-2' >Profile</a>
                        <p className=' cursor-pointer text-red-600' onClick={handleLogout}>Logout</p>
                    </div> :  ' '
                }


            </div>
        </div>
    </div>

    
</header>

    </div>
  )
}

export default Navbar