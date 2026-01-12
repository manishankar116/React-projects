import { Timestamp, addDoc, collection, doc, serverTimestamp, setDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { db } from '../firebase/firebase'
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Create = () => {
    const platforms = [
        'LinkedIn', 'Naukri', 'Indeed', 'Company Site', 'Glassdoor', 'Internshala', 'Unsop', 'Workable', 'Others'
    ]
    const status = ['Applied','To be apply', 'Shortlisted', 'Rejected', 'No Response', 'Waiting for Interview']

    const [jobStatus, setJobStatus] = useState(null)
    const [platform, setPlatform] = useState(null)
    const [companyName, setCompanyName] = useState(null)
    const [role, setRole] = useState(null)
    const [jobLink, setJobLink] = useState('')
    const [jobDescription, setJobDescription]= useState('')
    const [companyMail, setCompanyMail] = useState('')
    const [hrMail, setHrMail] = useState('')
    const [salary, setSalary] = useState(null)
    const [remarks, setRemarks] = useState('')
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [click, setClick] = useState(false)

    const datee = () => {
        const d = new Date();
        const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
        const date = d.getDate()
        const month = d.getMonth()
        const year = d.getFullYear()
        const res = date+' '+months[month]+' '+year
        return res
    }

    const addJob = async(e) => {
        e.preventDefault();
        if(!companyName || !role || !salary || !platform || !jobStatus){
            toast.error('Fields with * are required')
        }
        setClick(true)
        const docref = collection(db, 'jobs')
        await addDoc(docref, {
            email, companyName, role, salary, platform, jobStatus, jobLink, jobDescription, companyMail, hrMail, remarks, da : new Date()
        })
        .then(() => {
            navigate('/')
        })
    }

    useEffect(() => {
        setEmail(localStorage.getItem('job-manager'))
    }, [])
    
  return (
    <div>
        <div className="flex items-start p-12">
        
    <div className="mx-auto w-full max-w-[550px] bg-white">
    <h1 className=' text-xl w-full flex justify-center items-center font-bold'>New Job</h1>
        <form>
            <div className="mb-5">
                <label htmlFor="name" className="mb-3 block text-base font-medium text-[#07074D]">
                    Company Name<span className=' text-red-600'>*</span>
                </label>
                <input value={companyName} onChange={e => setCompanyName(e.target.value)} type="text" name="name" id="name" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label htmlFor="phone" className="mb-3 block text-base font-medium text-[#07074D]">
                    Role<span className=' text-red-600'>*</span>
                </label>
                <input value={role} onChange={e => setRole(e.target.value)} type="text" name="phone" id="phone" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label htmlFor="email" className="mb-3 block text-base font-medium text-[#07074D]">
                    Salary<span className=' text-red-600'>*</span>
                </label>
                <input value={salary} onChange={e => setSalary(e.target.value)} type="text" name="email" id="email" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label htmlFor="email" className="mb-3 block text-base font-medium text-[#07074D]">
                    Platform<span className=' text-red-600'>*</span>
                </label>
                <select value={platform} onChange={e => setPlatform(e.target.value)} name="email" id="email" placeholder="Enter your email"
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md">
                    <option value="" disabled>Select Platform</option>
                    {
                        platforms.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                        ))
                    }
                </select>
            </div>
            <div className="mb-5">
                <label htmlFor="email" className="mb-3 block text-base font-medium text-[#07074D]">
                    Job Status<span className=' text-red-600'>*</span>
                </label>
                <select value={jobStatus} onChange={e => setJobStatus(e.target.value)} name="email" id="email" placeholder="Enter your email"
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md">
                    <option value="" disabled>Select job status</option>
                    {
                        status.map((option, index) => (
                            <option key={index} value={option}>{option}</option>
                        ))
                    }
                </select>
            </div>

            <hr className=' mt-2 mb-4' />

            <div className="mb-5">
                <label htmlFor="phone" className="mb-3 block text-base font-medium text-[#07074D]">
                    Job link(optional)
                </label>
                <input value={jobLink} onChange={e => setJobLink(e.target.value)} type="text" name="phone" id="phone" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label htmlFor="phone" className="mb-3 block text-base font-medium text-[#07074D]">
                    Job Description(optional)
                </label>
                <textarea value={jobDescription} onChange={e=> setJobDescription(e.target.value)} type="text" name="phone" id="phone" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>

            <div className="mb-5">
                <label htmlFor="phone" className="mb-3 block text-base font-medium text-[#07074D]">
                    Company Mail(optional)
                </label>
                <input value={companyMail} onChange={e => setCompanyMail(e.target.value)} type="email" name="phone" id="phone" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label htmlFor="phone" className="mb-3 block text-base font-medium text-[#07074D]">
                    HR Mail(optional)
                </label>
                <input value={hrMail} onChange={e => setHrMail(e.target.value)} type="email" name="phone" id="phone" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>
            <div className="mb-5">
                <label htmlFor="phone" className="mb-3 block text-base font-medium text-[#07074D]">
                    Remarks/Feedback(optional)
                </label>
                <textarea value={remarks} onChange={e=> setRemarks(e.target.value)}  name="phone" id="phone" 
                    className="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-[#6A64F1] focus:shadow-md" />
            </div>

            <div>
                <button onClick={addJob} disabled={click ? true : false}
                    className="hover:shadow-form w-full rounded-md bg-[#6A64F1] py-3 px-8 text-center text-base font-semibold text-white outline-none">
                    {click ? 'Adding' : 'Add Job'}
                </button>
            </div>

        </form>
    </div>
</div>
    </div>
  )
}

export default Create