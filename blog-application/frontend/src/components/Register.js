import React from 'react'
import { useState } from 'react'
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'

const Register = () => {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [cPassword, setCPassword] = useState('')
    const navigate = useNavigate()

    const setSubmit = async(e) => {
        console.log(name, email, password);
        if(name.length == 0){
            toast('Name required')
        }
        if(email.length == 0){
            toast('Email required')
        }
        if(password.length < 6){
            toast('Password must be more than 6 characters')
        }
        if(password != cPassword){
            toast('Password not matched')
        }
        else{
            await axios.post('http://localhost:3001/register', {name : name,email: email,password: password}).then((res) => {
                
               if(res.data == 'user exists'){
                toast.error('User already exists')
               }
               if(res.data == 'registered successfully'){
                toast.success('Registered Successfuly')
                navigate('/login')
               }
                
            })
        }
    }

  return (
    <div>
        <Toaster />
        <div className="bg-grey-lighter min-h-screen flex flex-col">
            <div className="container max-w-sm mx-auto flex-1 flex flex-col items-center justify-center px-2">
                <div className="bg-white px-6 py-8 rounded shadow-md text-black w-full">
                    <h1 className="mb-8 text-3xl text-center">Sign up</h1>
                    <input 
                        type="text"
                        className="block border border-grey-light w-full p-3 rounded mb-4 focus:outline-slate-300"
                        name="fullname"
                        placeholder="Full Name"
                        value={name} onChange={e => setName(e.target.value)} />

                    <input 
                        type="text"
                        className="block border border-grey-light w-full p-3 rounded mb-4 focus:outline-slate-300"
                        name="email"
                        placeholder="Email"
                        value={email} onChange={e => setEmail(e.target.value)} />

                    <input 
                        type="password"
                        className="block border border-grey-light w-full p-3 rounded mb-4 focus:outline-slate-300"
                        name="password"
                        placeholder="Password"
                        value={password} onChange={e => setPassword(e.target.value)} />
                    <input 
                        type="password"
                        className="block border border-grey-light w-full p-3 rounded mb-4 focus:outline-slate-300"
                        name="confirm_password"
                        placeholder="Confirm Password"
                        value={cPassword} onChange={e => setCPassword(e.target.value)} />

                    <button
                        type="submit"
                        className="w-full text-center py-3 rounded bg-green-500 text-white hover:bg-green-dark focus:outline-none my-1"
                        onClick={setSubmit}>Create Account</button>

                    <div className="text-center text-sm text-grey-dark mt-4">
                        By signing up, you agree to the 
                        <a className="no-underline border-b border-grey-dark text-grey-dark" href="#">
                            Terms of Service
                        </a> and 
                        <a className="no-underline border-b border-grey-dark text-grey-dark" href="#">
                            Privacy Policy
                        </a>
                    </div>
                </div>

                <div className="text-grey-dark mt-6">
                    Already have an account? 
                    <a className="no-underline border-b border-blue text-blue-400" href="/login">
                        Log in
                    </a>.
                </div>
            </div>
        </div>
    </div>
  )
}

export default Register