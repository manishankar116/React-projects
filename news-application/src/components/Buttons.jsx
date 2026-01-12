import React from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';


const Buttons = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/bussiness')
  }

  

  return (
    <div className=' flex justify-center space-x-10 pt-6 bg-gray-200'>

        <button className=' p-1 bg-slate-300 rounded-3xl w-20 '><Link to='/'>All</Link></button>

        

        <button className=' p-1 bg-slate-300 rounded-3xl w-max pl-3 pr-3 hover:bg-blue-400 hover:text-white duration-150' onClick={handleClick}>Bussiness</button>
        <button className=' p-1 bg-slate-300 rounded-3xl w-max pl-3 pr-3 hover:bg-blue-400 hover:text-white duration-150'><Link to='/entertainment'>Entertainment</Link></button>
        <button className=' p-1 bg-slate-300 rounded-3xl w-max pl-3 pr-3 hover:bg-blue-400 hover:text-white duration-150'><Link to='/sports'>Sports</Link></button>
        <button className=' p-1 bg-slate-300 rounded-3xl w-max pl-3 pr-3 hover:bg-blue-400 hover:text-white duration-150'><Link to='/general'>General</Link></button>
        <button className=' p-1 bg-slate-300 rounded-3xl w-max pl-3 pr-3 hover:bg-blue-400 hover:text-white duration-150'><Link to='/health'>Health</Link></button>
        <button className=' p-1 bg-slate-300 rounded-3xl w-max pl-3 pr-3 hover:bg-blue-400 hover:text-white duration-150'><Link to='/science'>Science</Link></button>
        <button className=' p-1 bg-slate-300 rounded-3xl w-max pl-3 pr-3 hover:bg-blue-400 hover:text-white duration-150'><Link to='/technology'>Technology</Link></button>

        

    </div>
  )
}

export default Buttons