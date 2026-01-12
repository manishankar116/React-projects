import React from 'react';
import {FiGithub} from 'react-icons/fi'
import {RxTwitterLogo} from 'react-icons/rx';
import {FaLinkedinIn} from 'react-icons/fa';
import { MdMailOutline } from "react-icons/md";
import { FaWhatsapp } from "react-icons/fa";

const About = () => {
  return (
    <div className='h-[100vh] bg-[#142d4c] justify-center items-center flex pb-20 sm:pt-10 lg:pt-3' id='about'>
        <div className='flex items-center flex-col justify-center'>
            <div className=' justify-center flex items-center w-screen'>
                <img src="https://i.ibb.co/171HzkM/hello.jpg" className='about_image w-[250px] h-[250px] flex justify-center items-center  rounded-full object-cover bg-white p-1' alt="hello" />
            </div>
            <div className=' w-screen flex flex-col justify-center items-center'>
                <h1 className=' text-white flex  justify-center mb-7 text-3xl font-bold mt-2'>Who am I?</h1>
                <p className='  text-white flex items-center justify-center text-justify w-full pl-5 pr-5 lg:w-[600px]'>
                    As a recent graduate with a robust skill set in the MERN stack, both on the front-end and back-end, I bring hands-on experience through real-world projects that showcase my proficiency in creating dynamic and responsive web applications. Leveraging MongoDB, Express.js, React, and Node.js, I have successfully designed and implemented solutions that demonstrate my ability to create secure and efficient systems. With a keen eye for user experience and a comprehensive understanding of the MERN stack ecosystem, I am well-equipped to contribute to innovative and impactful software development projects.
                </p>
                <p className=' bg-gray-600 h-[1px] w-[600px] flex justify-center mt-5'></p>
                <div className=' flex mt-5 space-x-5 text-gray-500'>
                    <p className=' text-white font-bold mr-8'>Get Connect</p>
                    <a href="https://mail.google.com/mail/u/0/#inbox?compose=SxfkdhhXGGczbnmhkbNXlRwHdLPKPkjMKmwLbRfxcjrTzkNLGJdntDMjNHGWncnFdsLdnDkDXPfFNxcpcmgJcmmVdnZRdSQDLSKgHmbZnBjgncxDKdB" className=''><MdMailOutline className=' w-6 h-auto hover:text-gray-300 hover:duration-300 transition ease-in-out' /></a>
                    <a href="https://twitter.com/Mani_Shankar09"><RxTwitterLogo className=' w-6 h-auto hover:text-gray-300 hover:duration-300 transition ease-in-out' /></a>
                    <a href="https://t.co/pGxE8QuqWx"><FaLinkedinIn className=' w-6 h-auto hover:text-gray-300 hover:duration-300 transition ease-in-out' /></a>
                    <a href="https://github.com/ManiShankar09"><FiGithub className=' w-6 h-auto hover:text-gray-300 hover:duration-300 transition ease-in-out' /></a>
                    <a href="https://wa.me/918247481116"><FaWhatsapp className=' w-6 h-auto hover:text-gray-300 hover:duration-300 transition ease-in-out' /></a>

                </div>
            </div>
        </div>
        
    </div>
  )
}

export default About