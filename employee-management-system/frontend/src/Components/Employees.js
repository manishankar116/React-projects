import React, { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import {  Link } from 'react-router-dom';
import Pagination from './Pagination';

const Employees = () => {
    const [data, setData] = useState();
    const [perpage, setPerpage] = useState([]);
    const [search, setSearch] = useState('');

    const pages = []
    for(let i = 1; i < Math.ceil(data&&data.length/10) + 1; i++){
        pages.push(i)
    }

    const pageHandler = (pageNumber) => {
        setPerpage(data.slice((pageNumber*10) -10 , pageNumber * 10))
    }

    const fetchData = async() => {
        axios.get('https://employee-management-system-qtxx.onrender.com/read').then(res => {setData(res.data); setPerpage(res.data.slice(0, 10))})
    }

    useEffect(() => {
        fetchData()
    }, [])



    const handleDelete = async(id) => {
        axios.delete(`https://employee-management-system-qtxx.onrender.com/delete/${id}`).then(res => {
            if(res.status === 200){
                toast.success('Deleted Successfully');
                fetchData();
            }else{
                toast.success('Failed to Deleted')
            }
        } )
        
    }

  return (
    <div>
        
        <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
            <table className=" w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <caption className=" p-5 text-2xl font-semibold text-left text-gray-900 bg-white dark:text-white dark:bg-gray-800">
                    Employee Management System
                    <div className=' flex items-center mt-4'>

                        <a href='/addemployee'><button className=' text-sm font-normal bg-blue-500 p-2 text-white rounded-full'>Add Employee</button></a>

                        <div className="relative text-gray-600 focus-within:text-gray-400 ml-40">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-2">
                                <button type="submit" className="p-1 focus:outline-none focus:shadow-outline">
                                <svg fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" class="w-6 h-6"><path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                                </button>
                            </span>
                            <input type="search" value={search} onChange={e => setSearch(e.target.value)} name="q" className="py-2 text-sm text-white rounded-md pl-10 focus:outline-none focus:bg-white focus:text-gray-900" placeholder="Search for employee" autocomplete="off" />
                        </div>

                    </div>

                </caption>

                <thead className=" text-xs text-gray-700 uppercase  bg-gray-100 dark:bg-gray-700 dark:text-gray-400">
                    <tr>    

                        <th scope="col" className="px-6 py-3">
                           ID
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Employee Name
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Email
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Role
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Salary
                        </th>
                        <th scope="col" className="px-6 py-3">
                            Start Date
                        </th>
                        <th scope="col" className="px-3 py-3">
                            <span className=' '>Action</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {   search.length() > 1 ? 
                        perpage &&  perpage.map((emp, i) => (
                            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700" key={emp._id}>
                                <td className="px-6 py-4">
                                    {emp.ID}
                                </td>
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {emp.name}
                                </th>
                                <td className="px-6 py-4">
                                    {emp.email}
                                </td>
                                <td className="px-6 py-4">
                                    {emp.role}
                                </td>
                                <td className="px-6 py-4">
                                    ${emp.salary}
                                </td>
                                <td className="px-6 py-4">
                                    {emp.Sdate}
                                </td>
                                <td className=" py-4 flex gap-x-4">
                                    <Link to={`/edit/${emp._id}`}><button className=' text-blue-500 '>Edit</button></Link>
                                    <button className=' text-red-600' onClick={() => handleDelete(emp._id)}>Delete</button>
                                </td>
                            
                            </tr>
                        )) : 'Loading'
                    }
                </tbody>
            </table>
        </div>

        <div className=' flex mb-6 mt-5 justify-center items-center'>
        {
            pages && pages.map(page => (
                <button className=' flex outline-4 gap-10 space-x-10 ml-7 cursor-pointer' onClick={() => pageHandler(page)} key={page}>{page}</button>
            ))
        }
        </div>
            
    </div>
  )
}

export default Employees