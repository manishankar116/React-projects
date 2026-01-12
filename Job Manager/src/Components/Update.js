import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { analytics, db } from '../firebase/firebase'
import toast from 'react-hot-toast'
import { logEvent } from 'firebase/analytics'

const Update = () => {
    const {id} =useParams()

    const platforms = [
        'LinkedIn', 'Naukri', 'Indeed', 'Company Site', 'Glassdoor', 'Internshala', 'Unsop', 'Workable', 'Others'
    ]
    const status = ['Applied','To be apply', 'Shortlisted', 'Rejected', 'No Response', 'Waiting for Interview']

    const [jobStatus, setJobStatus] = useState('')
    const [platform, setPlatform] = useState('')
    const [companyName, setCompanyName] = useState('')
    const [role, setRole] = useState('')
    const [jobLink, setJobLink] = useState('')
    const [jobDescription, setJobDescription]= useState('')
    const [companyMail, setCompanyMail] = useState('')
    const [hrMail, setHrMail] = useState('')
    const [salary, setSalary] = useState('')
    const [remarks, setRemarks] = useState('')
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [click, setClick] = useState(false)


    const updateJob = async(e) => {
        e.preventDefault();
        setClick(true)
        const docRef = doc(db, 'jobs', id && id)
        await updateDoc(docRef, {
            email, companyName, role, salary, platform, jobStatus, jobLink, jobDescription, companyMail, hrMail, remarks

        })
        .then(() => {
            navigate('/')            
            toast.success('Updated Successfully')
            
        }).catch(err => {
            toast.error(err.code)
        })
    }

    const fetchDoc = async() => {
        const docRef = doc(db, 'jobs', id && id)
        const docSnap = await getDoc(docRef)

        if(docSnap.exists()){
            setCompanyName(docSnap.data().companyName)
            setRole(docSnap.data().role)
            setJobStatus(docSnap.data().jobStatus)
            setPlatform(docSnap.data().platform)
            setSalary(docSnap.data().salary)
            setCompanyMail(docSnap.data().companyMail)
            setHrMail(docSnap.data().hrMail)
            setJobDescription(docSnap.data().jobDescription)
            setJobLink(docSnap.data().jobLink)
            setRemarks(docSnap.data().remarks)
        }else{
            console.log('No doc found');
        }
    }

    useEffect(() => {
        fetchDoc()
        logEvent(analytics, 'update_job')
    }, [])
    
  return (
    <div>
                <div className="flex items-start p-12">
        
    <div className="mx-auto w-full max-w-[550px] bg-white">
    <h1 className=' text-xl w-full flex justify-center items-center font-bold'>Update Job</h1>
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
                <button onClick={updateJob} disabled={click ? true : false}
                    className="hover:shadow-form w-full rounded-md bg-[#6A64F1] py-3 px-8 text-center text-base font-semibold text-white outline-none">
                    {click ? 'Updating' :  'Update Job'}
                </button>
            </div>

        </form>
    </div>
</div>

    </div>
  )
}

export default Update