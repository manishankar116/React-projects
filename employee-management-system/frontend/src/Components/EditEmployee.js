import React, {useEffect, useState} from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { TailSpin } from 'react-loader-spinner'
import axios from 'axios'
import { toast } from 'react-hot-toast'

const EditEmployee = () => {

    const {id} = useParams();

    const [employeeName, setEmployeeName] = useState('')
    const [email, setEmail] = useState('')
    const [role, setrole] = useState('')
    const [salary, setSalary] = useState('')
    const [date, setDate] = useState('')
    const navigate = useNavigate();
    const [status, setStatus] = useState(false);
    const [click, setClick] = useState(false);

    

    const fetchData = async() => {
        axios.get(`https://employee-management-system-qtxx.onrender.com/edit/${id}`)
        .then(res => {
            setEmployeeName(res.data.name)
            setEmail(res.data.email)
            setrole(res.data.role)
            setSalary(res.data.salary)
            setDate(res.data.Sdate)
        })
    }

    
    useEffect(() => {
        fetchData();
    }, [])
    
    const handleEdit = async(e) => {
        e.preventDefault();
        setClick(true);
        axios.put(`https://employee-management-system-qtxx.onrender.com/update/${id}`, {employeeName, email, role, salary, date})
        .then(res => {
            if(res.status === 200){
                setStatus(true);
                toast.success('Updated Successfully');
                navigate('/')

            }
            else{
                toast.error('Failed to update')
            }
        })
    }



  return (
    <div className=''>
        <div className="p-8 rounded border border-gray-200 ">
            <h1 className=" font-medium text-3xl flex">Edit Employee</h1>

            <form className=''>
                <div className="mt-8 grid gap-4">
                <div>
                    <label for="name" className="text-sm text-gray-700 flex  mb-1 font-medium ">Name</label>
                    <input type="text" name="name" id="name" value={employeeName} autoComplete='none' onChange={e => setEmployeeName(e.target.value)} className="bg-gray-100 border border-gray-200 rounded py-1 px-3 block focus:ring-blue-500 focus:border-blue-500 text-gray-700 w-full outline-gray-400" placeholder="Enter your name" />
                </div>

                <div>
                    <label for="email" className="text-sm text-gray-700 flex mb-1 font-medium">Email Adress</label>
                    <input type="text" name="email" id="email" value={email} onChange={e => setEmail(e.target.value)} className="bg-gray-100 border border-gray-200 rounded py-1 px-3 block focus:ring-blue-500 focus:border-blue-500 text-gray-700 w-full outline-gray-400" placeholder="yourmail@provider.com" />
                </div>

                <div>
                    <label for="job" className="text-sm text-gray-700 flex mb-1 font-medium">Job title</label>
                    <input type="text" name="job" id="job" value={role} onChange={e => setrole(e.target.value)} className="bg-gray-100 border border-gray-200 rounded py-1 px-3 block focus:ring-blue-500 focus:border-blue-500 text-gray-700 w-full outline-gray-400" placeholder="(ex. developer)" />
                </div>
                <div>
                    <label for="salary" className="text-sm text-gray-700 flex mb-1 font-medium">Salary</label>
                    <input type="text" name="job" id="job" value={salary} onChange={e => setSalary(e.target.value)} className="bg-gray-100 border border-gray-200 rounded py-1 px-3 block focus:ring-blue-500 focus:border-blue-500 text-gray-700 w-full outline-gray-400" placeholder="(ex. developer)" />
                </div>

                <div>
                    <label for="date" className="text-sm text-gray-700 flex mb-1 font-medium">Start Date</label>
                    <input type="date" name="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="bg-gray-100 border border-gray-200 rounded py-1 px-3 block focus:ring-blue-500 focus:border-blue-500 text-gray-700 w-full outline-gray-400" placeholder="(01/01/1993)" />
                </div>
                </div>

                <div className="space-x-4 mt-8 flex">
                <button type="submit" className=" py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 active:bg-blue-700 disabled:opacity-50 flex" onClick={handleEdit}>{
                    click & !status ? <TailSpin
                    height="20"
                    width="20"
                    color="#FFFFFF"
                    radius="1"
                    wrapperStyle={{}}
                    wrapperClass=""
                    visible={true} /> : 'Save'
                }
                </button>
                <Link to='/'><button className="py-2 px-4 bg-white border border-gray-200 text-gray-600 rounded hover:bg-gray-100 active:bg-gray-200 disabled:opacity-50 flex">Cancel</button></Link>

                </div>
            </form>
        </div>
    </div>
  )
}

export default EditEmployee