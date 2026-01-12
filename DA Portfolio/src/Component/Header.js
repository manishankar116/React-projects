import React, { useEffect, useState } from 'react'
import { Link } from 'react-scroll'

const Header = () => {

  const [scroll, setScroll] = useState(false);

  useEffect(() => {
    function handleScroll() {
      if (window.pageYOffset > 0) {
        setScroll(true);
      } else {
        setScroll(false);
      }
    }

    window.addEventListener('scroll', handleScroll); 

    return () => {

      window.removeEventListener('scroll', handleScroll); 

    };
  }, []);

  return (
    <div className=' h-screen'>
        <div className="">
  <header className={`relative flex max-w-screen-xl flex-col overflow-hidden px-4 py-4 text-blue-900 md:mx-auto md:flex-row md:items-center ${scroll ?  'backdrop-blur-md bg-opacity-50' : 'bg-white'}`}>
    <a href="#" className=" flex w-full cursor-pointer items-center   font-black">

      Mani Shankar
    </a>
    <input type="checkbox" className="peer hidden" id="navbar-open" />
    <label className="absolute top-5 right-7 cursor-pointer md:hidden" for="navbar-open">
      <span className="sr-only">Toggle Navigation</span>
      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </label>
    <nav aria-label="Header Navigation" className="peer-checked:mt-8 peer-checked:max-h-56 flex max-h-0 w-full flex-col items-center justify-between overflow-hidden transition-all md:ml-24 md:max-h-full md:flex-row md:items-start">
      <ul className="flex flex-col items-center space-y-2 md:ml-auto md:flex-row md:space-y-0">
        <li className="font-bold md:mr-12"><a href="#"><Link to='home' smooth={true} duration={600}>Home</Link></a></li>
        <li className="md:mr-12"><a href="#"><Link to='about' smooth={true} duration={600}>About</Link></a></li>
        <li className="md:mr-12"><a href="#"><Link to='works' smooth={true} duration={600}>Works</Link></a></li>
        <li className="md:mr-12"><a href="#"><Link to='dashboards' smooth={true} duration={600}>Dashboards</Link></a></li>

        <li className="md:mr-12">
          <button className="rounded-full border-2 border-blue-900 px-6 py-1 text-blue-900 transition-colors hover:bg-blue-900 hover:text-white w-fit"><a href='https://drive.google.com/file/d/1w8DbQE-8CIBTOi8-_tmuhOy6XL-oJ78l/view?usp=sharing'>Resume</a></button>
        </li>
      </ul>
    </nav>
  </header>

  <div className="mx-auto h-full px-4 mt-0 lg:-mt-36 sm:items-center justify-center  sm:max-w-xl md:max-w-full md:px-24 md:py-36 lg:max-w-screen-xl lg:px-8" id='home'>
    <div className="flex flex-col items-center justify-between lg:flex-row">
      <div className="">
        <div className="lg:max-w-xl lg:pr-5">
          <h2 className="mb-6 max-w-lg text-2xl font-light leading-snug tracking-tight text-blue-950 sm:text-7xl">
            Hello, I'm 
            <span className="my-1 inline-block font-bold text-blue-950 ml-2"> Mani Shankar Vasa</span>
          </h2>
          <p className="text-base text-gray-700">The goal is to turn data into information and information into insight.</p>
        </div>
        <div className="mt-10 flex flex-col items-center md:flex-row">
          <a href="https://drive.google.com/file/d/1w8DbQE-8CIBTOi8-_tmuhOy6XL-oJ78l/view?usp=sharing" className="mb-3 inline-flex h-12 w-full items-center justify-center rounded bg-blue-950 px-6 font-medium tracking-wide text-white shadow-md transition duration-200 md:mr-4 md:mb-0 md:w-auto focus:outline-none hover:bg-blue-800">Resume</a>
        </div>
        

      </div>
      <div className="relative  lg:ml-32 lg:w-1/2">

        <div className="w-fit rounded-[6rem] mx-auto overflow-hidden rounded-tl-none rounded-br-none">

          <img className=" w-[450px] lg:w-full" src="https://img.freepik.com/free-vector/site-stats-concept-illustration_114360-1509.jpg?t=st=1710005923~exp=1710009523~hmac=1daf928bc4cbbc2317a55efe834a7979d4a4f887e5d307c800ee4fe7e76250f2&w=740" alt="" />
        </div>
      </div>
    </div>
  </div>
</div>

    </div>
  )
}

export default Header