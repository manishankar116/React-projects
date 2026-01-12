import { collection, deleteDoc, doc, getDoc, onSnapshot, query, where } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { analytics, db } from '../firebase/firebase';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { logEvent } from 'firebase/analytics';

const Home = () => {

    const [email, setEmail] = useState('')
    const [jobStatus, setJobStatus] = useState()
    const statuss = ['Applied','To be apply', 'Shortlisted', 'Rejected', 'No Response', 'Waiting for Interview']
    const month = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const [jobs, setJobs] = useState([])
    const navigate = useNavigate()

    const checkUser = async() => {
      const user = await localStorage.getItem('job-manager');
      if(user){
        setEmail(user)
        await fetchData()
      }
      else{
        navigate('/login')
        toast.error('You must need to login.')
      }

    }

    useEffect(() => {
        checkUser()
        logEvent(analytics, 'home')

    }, [email])

    const fetchData = async() => {
      const docRef = collection(db, 'jobs')
      const q =  query(docRef, where('email', '==', email))
      onSnapshot(q, (snapshot) => {
        let data = []
        snapshot.docs.forEach(doc => {
          data.push({...doc.data(), id : doc.id})
          setJobs(data)

          
        })
      })
    }

    var status = (state) => {
      if(state === 'Applied') return 'bg-green-100 text-green-800'
      else if(state === 'To be apply') return 'bg-orange-100 text-orange-900'
      else if(state === 'No Response') return 'bg-gray-200 text-gray-800'
      else if(state === 'Shortlisted') return 'bg-blue-100 text-blue-800'
      else if(state === 'Rejected') return 'bg-red-100 text-red-800'
      else if(state === 'Waiting for Interview') return 'bg-yellow-100 text-yellow-800'
    }

    const handleUpdate = (id) =>{
      navigate(`/update/${id}`)
    }

    const handleView = (id) => {
      navigate(`/job/${id}`)
    }

    const handleDelete = async(id) => {
      const docRef =  doc(db, 'jobs', id)
      await deleteDoc(docRef)
      .then(() => {
        toast.success('Job deleted Successfully')
      })
    }

  return (
    <div>
      <div className=" -my-2 py-2 overflow-x-auto sm:-mx-6 sm:px-6 lg:-mx-8 pr-10 lg:px-8">
          <div className=' flex items-center justify-between mt-6'>
              <div className="flex px-4 py-3 rounded-md border-2 border-blue-200 ml-10">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904" width="16px"
              className="fill-gray-600 mr-3 rotate-90">
              <path
                d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z">
              </path>
            </svg>
            <input type="email" placeholder="Search Something..." className="w-full outline-none bg-transparent text-gray-600 text-sm" />
          </div>
              <div>
                <a href='/create'><button className=' mr-10 bg-blue-500 p-2 rounded-md text-white px-5'>Add Job</button></a>
                <a href='/report'><button className=' mr-10 bg-blue-500 p-2 rounded-md text-white px-5'>Reports</button></a>
              </div>
          </div>
                <div className="align-middle inline-block min-w-full shadow overflow-hidden bg-white shadow-dashboard px-8 pt-3 rounded-bl-lg rounded-br-lg">  
                    <table className="min-w-full">
                        <thead>
                            <tr>
                                <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm leading-4 text-blue-500 tracking-wider">Company Name</th>
                                <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm leading-4 text-blue-500 tracking-wider">Role</th>
                                <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm leading-4 text-blue-500 tracking-wider">Platform</th>
                                <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm leading-4 text-blue-500 tracking-wider">Status</th>
                                <th className="px-6 py-3 border-b-2 border-gray-300 text-left text-sm leading-4 text-blue-500 tracking-wider">Created At</th>
                                <th className="px-6 py-3 border-b-2 border-gray-300 text-blue-500">Action</th>
                            </tr>
                        </thead>
                        {jobs?.map((job, index) => (
                          <tbody className="bg-white" >
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-no-wrap border-b border-gray-400">
                                <div className="text-sm leading-5 text-blue-900">{job.companyName}</div>
                                    </td>
                                        <td className="px-6 py-4 whitespace-no-wrap border-b text-blue-900 border-gray-400 text-sm leading-5">{job.role}</td>
                                        <td className="px-6 py-4 whitespace-no-wrap border-b text-blue-900 border-gray-400 text-sm leading-5">{job.platform}</td>
                                        <td className="px-6 py-4 whitespace-no-wrap border-b text-blue-900 border-gray-400 text-sm leading-5">
                                          <span className=" px-3 py-1 font-semibold leading-tight">
                                            <span aria-hidden className={`${status(job.jobStatus)}  rounded-full p-1 px-2`}>{job.jobStatus}</span>
                                        
                                          </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-no-wrap border-b border-gray-400 text-blue-900 text-sm leading-5">{job.da.toDate().getDate()} {month[job.da.toDate().getMonth()]} {job.da.toDate().getFullYear()}</td>
                                        <td className="px-6 py-4 whitespace-no-wrap text-right border-b border-gray-400 text-sm leading-5 flex gap-3 justify-center items-center">
                                          <button className="px-3 py-1 border-blue-500 border text-blue-500 rounded transition duration-300 hover:bg-blue-700 hover:text-white focus:outline-none text-sm" onClick={() => handleUpdate(job.id)}>Update Job</button>
                                          <button onClick={() => handleView(job.id)}  className="px-3 py-1 border-black border text-black rounded transition duration-300 hover:bg-black hover:text-white focus:outline-none text-sm">View Job</button>
                                          <button onClick={(e) => handleDelete(job.id)} className="px-3 py-1 border-red-500 border text-red-500 rounded transition duration-300 hover:bg-red-700 hover:text-white focus:outline-none text-sm">Delete Job</button>


                                    </td>
                          </tr>
                        </tbody>
                        ))}
                    </table>

                </div>
            </div>
            
    </div>
  )
}

export default Home