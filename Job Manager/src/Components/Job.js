import { doc, getDoc } from 'firebase/firestore'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { db } from '../firebase/firebase'

const Job = () => {
    const {id} = useParams()
    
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
    const [da, setDa] = useState('')
    const month = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];


    const navigate = useNavigate()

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
            setDa(docSnap.data().da)
        }else{
            console.log('No doc found');
        }
    }

    useEffect(() => {
        fetchDoc()
    }, [])

  return (
    <div className=' flex justify-center items-center h-screen'>
        <div className="bg-white w-[500px] shadow overflow-hidden sm:rounded-lg">
        <h1 className=' flex justify-center items-center text-lg font-bold'>Job Details</h1>

            <div className="px-4 py-5 sm:px-6">
                <h3 className="text-lg leading-6 font-medium text-gray-900">
                    {companyName&&companyName}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-gray-500">
                    {role && role}
                </p>
            </div>
            <div className="border-t border-gray-200">
                <dl>
                    <div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Job Status
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {jobStatus}
                        </dd>
                    </div>
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Platform
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {platform}
                        </dd>
                    </div>
                    <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Salary
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {salary}
                        </dd>
                    </div>
                    
                    {jobLink ?<div className="bg-gray-50 px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Job Link
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {jobLink}
                        </dd>
                    </div>:''}
                    {jobDescription ? <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Job Description
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {jobDescription}
                        </dd>
                    </div>:''}
                    {companyMail ? <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Company Mail
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {companyMail}
                        </dd>
                    </div>:''}
                    {hrMail ? <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            HR Mail
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {hrMail}
                        </dd>
                    </div>:''}
                    {remarks ? <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Remarks
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {remarks}
                        </dd>
                    </div>:''}
                    {da ? <div className="bg-white px-4 py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                        <dt className="text-sm font-medium text-gray-500">
                            Created At
                        </dt>
                        <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">
                            {da.toDate().getDate()} {month[da.toDate().getMonth()]} {da.toDate().getFullYear()}
                        </dd>
                    </div>:''}

                </dl>
            </div>
        </div>
    </div>
  )
}

export default Job