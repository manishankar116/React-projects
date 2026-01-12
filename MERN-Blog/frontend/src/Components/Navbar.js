import React, { useEffect, useState } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { toast } from 'react-hot-toast';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUser, setIsUser] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLogout = () => {
    signOut(auth).then(() => toast.success('You are Logged off'))
    .catch(err => {
        if(err) toast.error('Unable to logout')
    })
  }

  useEffect(() => {
    onAuthStateChanged(auth , user => {
        if(user){
            setIsUser(true)
        }
    })
  })

  return (
    <nav className=" bg-gray-100 shadow-md text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0  font-bold"><img className=' w-20 h-20' src='https://o.remove.bg/downloads/197daf91-d8df-47a2-b466-58ca53dcdb77/BLOGS-removebg-preview.png' alt='logo' /></div>
          </div>
          <div className="hidden md:block">
            <div className="ml-4 flex items-center space-x-4">
              <a href="/" className="  px-3 py-2 rounded-md text-sm hover:underline underline-offset-4 hover:to-blue-500 transition-all hover:duration-15e">
                Home
              </a>
              <a href="/create" className="  hover:underline-offset-4 hover:underline px-3 py-2 rounded-md text-se">
                Create
              </a>
              <a href="/profile" className=" px-3 py-2 rounded-md text-se">
                Profile
              </a>
              {
                isUser ? <button  onClick={handleLogout}  class="px-6 py-1 text-sm  tracking-wide  capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring text-white focus:ring-blue-300 focus:ring-opacity-80">
                Logout
              </button> : <a href='/login' className=' px-6 py-1 text-sm  tracking-wide  capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring text-white focus:ring-blue-300 focus:ring-opacity-80 cursor-pointer '>Login</a>
              }
              {
                !isUser ? <a href='/signup'>
                <button class="px-6 py-1 text-sm  tracking-wide  capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring text-white focus:ring-blue-300 focus:ring-opacity-80">
                    SignUp
                </button>
                </a> : ''
              }
              {/* Add more navigation links here */}
            </div>
          </div>
          <div className="block md:hidden">
            <button
              onClick={toggleMenu}
              className="text-gray-300 hover:text-white focus:outline-none focus:text-white"
            >
              <svg
                className="h-6 w-6 fill-current text-black"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                {isMenuOpen ? (
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4 5h16a1 1 0 010 2H4a1 1 0 010-2zm0 5h16a1 1 0 010 2H4a1 1 0 010-2zm0 4h16a1 1 0 010 2H4a1 1 0 010-2z"
                  />
                ) : (
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="/" className=" block px-3 py-2 rounded-md text-base">
              Home
            </a>
            <a href="/create" className=" block px-3 py-2 rounded-md text-base">
              Create
            </a>
            <a href="/profile" className=" block px-3 py-2 rounded-md text-base">
              Profile
            </a>
            <div className=' flex flex-col gap-y-7 w-max'>
                <button class="px-6 py-1 text-sm tracking-wide  capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring text-white focus:ring-blue-300 focus:ring-opacity-80">
                    Login
                </button>
                <button class="px-6 py-1 text-sm  tracking-wide  capitalize transition-colors duration-300 transform bg-blue-600 rounded-lg hover:bg-blue-500 focus:outline-none focus:ring text-white focus:ring-blue-300 focus:ring-opacity-80">
                    Signup
                </button>
            </div>
            {/* Add more navigation links here */}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
