import React, { useState } from 'react'

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const toggleNavbar = () => {
      setIsOpen(!isOpen);
    };

  return (
    <div>
        <header className="pb-6 bg-white lg:pb-0">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 lg:h-20">
            <div className="flex-shrink-0">
                <h2 className=' text-2xl font-bold'>Mani Shankar</h2>
            </div>

            <button onClick={toggleNavbar} type="button" className="inline-flex p-2 text-black transition-all duration-200 rounded-md lg:hidden focus:bg-gray-100 hover:bg-gray-100">

                    <div>
                        <svg className="block w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 8h16M4 16h16" />
                        </svg>

                        <svg className="hidden w-6 h-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </div>
            
            </button>

            <div className="hidden lg:flex lg:items-center lg:ml-auto lg:space-x-10">
                <p className="text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Features </p>

                <p className="text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Solutions </p>

                <p className="text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Resources </p>

                <p className="text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Pricing </p>
            </div>

        </nav>

        <nav className= {`pt-4 pb-6 bg-white border border-gray-200 rounded-md shadow-md lg:hidden transition-all duration-300 ${
            isOpen ? 'block' : 'hidden'}`}>
            <div className="flow-root">
                <div className="flex flex-col px-6 -my-2 space-y-1">
                    <p className="inline-flex py-2 text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Features </p>

                    <p className="inline-flex py-2 text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Solutions </p>

                    <p className="inline-flex py-2 text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Resources </p>

                    <p className="inline-flex py-2 text-base font-semibold text-black transition-all duration-200 hover:text-blue-600 focus:text-blue-600"> Pricing </p>
                </div>
            </div>

        </nav>
    </div>
</header>

    </div>
  )
}

export default Navbar