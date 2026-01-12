import axios from 'axios'
import React, { useEffect, useState } from 'react'

const Friends = ({user}) => {

    const [users, setUsers] = useState([])
    const fetchUsers = () => {
        axios.get('https://social-media-server-weld.vercel.app/fetch-users')
        .then(res => setUsers(res.data))
    }

    useEffect(() => {
        fetchUsers();
    }, [])

  return (
    <div className=' hidden lg:block bg-white p-2 px-3 h-fit'>
        <div className=' w-[300px]'>
        <div className="flex justify-between items-center mb-4 ">
            <h3 className="text-base font-bold leading-none text-gray-900">Suggested friends</h3>
            <a href="#" className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-500">
                View all
            </a>
    </div>
            {  users &&  
                users.map(user1 => ( user1._id !== user && <div className=" flow-root">
                    <ul role="list" className="divide-y divide-gray-200 dark:divide-gray-700">

                        <li className="pt-3 pb-0 sm:pt-4 hover:underline">
                            <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0">
                                    <img className="w-8 h-8 rounded-full" src={user1?.profileUrl} alt="Thomas image" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <a href={`/user/${user1?._id}`}><p className="text-sm font-medium text-gray-900 truncate dark:text-white">
                                        {user1?.firstname} {user1?.lastname}
                                    </p></a>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
                ))
            }
        </div>
    </div>
  )
}

export default Friends