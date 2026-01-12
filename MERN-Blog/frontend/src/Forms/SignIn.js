import React, { useState } from 'react';
import { auth } from '../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const SignIn = () => {
    const [email, setEmail] = useState('')
    const[password, setPassword] = useState('');
    const navigate = useNavigate(0)
    const handleSubmit = async(e) => {
        e.preventDefault();
        signInWithEmailAndPassword(auth, email, password)
        .then(user => {
            if(user) {
                navigate('/');
                toast.success('Loggin Successfully')
            }else{
                toast.error('User not Found')
            }
        })
        .catch(err => {
            if(err) toast.error('Invalid Credentials')
        })
    }
  return (
    <div className=' flex justify-center items-center h-screen'>
        <div className="w-full max-w-sm mx-auto overflow-hidden bg-white rounded-lg shadow-md ">
    <div className="px-6 py-4">
        <div className="flex justify-center mx-auto">
            <img className="w-auto h-7 sm:h-8" src="https://merakiui.com/images/logo.svg" alt="" />
        </div>

        <h3 className="mt-3 text-xl font-medium text-center text-gray-600 ">Welcome Back</h3>

        <p className="mt-1 text-center text-gray-500 dark:text-gray-400">Login or create account</p>

        <form onSubmit={handleSubmit}>
            <div className="w-full mt-4">
                <input className="block w-full px-4 py-2 mt-2 text-gray-700 placeholder-gray-500 bg-white border rounded-lg  dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email Address" aria-label="Email Address" />
            </div>

            <div className="w-full mt-4">
                <input className="block w-full px-4 py-2 mt-2 text-gray-700 placeholder-gray-500 bg-white border rounded-lg  dark:border-gray-600 dark:placeholder-gray-400 focus:border-blue-400 dark:focus:border-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring focus:ring-blue-300" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" aria-label="Password" />
            </div>

            <div className="flex items-center justify-between mt-4">
                <a href="forgetpassword" className="text-sm text-gray-600  hover:text-gray-500">Forget Password?</a>

                <button className="px-6 py-2 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-blue-500 rounded-lg hover:bg-blue-400 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-50">
                    Sign In
                </button>
            </div>
        </form>
    </div>

    <div className="flex items-center justify-center py-4 text-center bg-gray-50 ">
        <span className="text-sm text-gray-600 ">Don't have an account? </span>

        <a href="/signup" className="mx-2 text-sm font-bold text-blue-500 dark:text-blue-400 hover:underline">Register</a>
    </div>
</div>
    </div>
  )
}

export default SignIn