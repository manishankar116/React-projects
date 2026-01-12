import axios from 'axios'
import { useState } from "react";
import {toast} from 'react-hot-toast'
import { useNavigate } from 'react-router-dom';
const Register = () => {
  const [firstname, setFirstname] = useState(null);
  const [lastname, setLastname] = useState(null);
  const [mail, setMail] = useState(null);
  const [password, setPassword] = useState(null);
  const [confirmPassword, setConfirmPassword] = useState(null);
  const [status, setStatus] = useState(false)
  const navigate = useNavigate()
  const [click, setClick] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault();

    if(!firstname || !lastname || !mail || !password || ! confirmPassword){
      toast.error('All fields required')
    }
    else if(password !== confirmPassword){
      toast.error('Passwords not matched')
    }
    else if(password.length < 6){
      toast.error('Password must be more than 6 characters')
    }
    else{
      setClick(true);
      axios.post('https://social-media-server-weld.vercel.app/register' ,{firstname, lastname, mail, password})
      .then(res => {
        
        if(res.data === 'User found') {toast.error(`User with ${mail} already exists`); setClick(false); setStatus(false)}
        else if(res.data === 'Internal server error') {toast.error('Failed to register. Please try again'); setClick(false); setStatus(false)}
        else if(res.data === 'Failed to create') {toast.error('Failed to  Create'); setClick(false); setStatus(false)}
        else{
          setStatus(true)
          toast.success('Registered Successfully')
          navigate('/login')
        }
      })
    }


      
  };
    

  return (
    <div>
      
      <section className="flex flex-col items-center pt-6 justify-center h-screen">
        <div
          className="w-full bg-white rounded-lg shadow  md:mt-0 sm:max-w-md xl:p-0 ">
          <div className="p-6 space-y-4 md:space-y-6 sm:p-8">
            <h1 className="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl ">Create an
              account
            </h1>
            <form className="space-y-4 md:space-y-6" method="POST">
              <div>
                <label htmlFor="firstname" className="block mb-2 text-sm font-medium text-gray-900 ">Firstname</label>
                <input value={firstname} onChange={e => setFirstname(e.target.value)} type="text" name="firstname" id="firstname" className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5" placeholder="" required="" />
              </div>
              <div>
                <label htmlFor="lastname" className="block mb-2 text-sm font-medium text-gray-900 ">Lastname</label>
                <input value={lastname} onChange={e => setLastname(e.target.value)} type="text" name="lastname" id="lastname" className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5" placeholder="" required="" />
              </div>
              <div>
                <label htmlFor="mail" className="block mb-2 text-sm font-medium text-gray-900 ">Mail</label>
                <input value={mail} onChange={e => setMail(e.target.value)} type="text" name="mail" id="mail" className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5" placeholder="" required="" />
              </div>
              <div>
                <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 ">Password</label>
                <input value={password} onChange={e => setPassword(e.target.value)} type="password" name="password" id="password" placeholder="" className=" bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5" required="" />
              </div>
              <div>
                <label htmlFor="confirmPassword" className="block mb-2 text-sm font-medium text-gray-900 ">Confirm Password</label>
                <input value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} type="password" name="confirmPassword" id="confirmPassword" placeholder="" className="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-black focus:border-black block w-full p-2.5" required="" />
              </div>
              <button type="submit" disabled={click && !status ? true : false}  onClick={handleSubmit} className="w-full text-white bg-black hover:bg-black focus:ring-4 focus:outline-none focus:ring-black font-medium rounded-lg text-sm px-5 py-2.5 text-center ">{click && !status ? 'Registering...' : 'Register'}</button>
              <p className="text-sm font-light text-gray-500">Already have an account? <a
                  className="font-medium text-blue-600 hover:underline" href="/login">Login here</a>
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Register