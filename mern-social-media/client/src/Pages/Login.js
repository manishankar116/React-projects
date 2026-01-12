import{ useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const [mail, setMail] = useState(null)
    const [password, setPassword] = useState(null)
    const [click, setClick] = useState(false)
    const [status ,setStatus] = useState(false)
    const navigate = useNavigate()

    const handleLogin = async(e) => {
        e.preventDefault();
        if(!mail){
            toast.error('Mail required')

        }
        else if(!password){
            toast.error('Password required')
        }
        setClick(true)
        await axios.post('https://social-media-server-weld.vercel.app/login', {mail, password})
        .then(res => {
            setStatus(true);
            if(res.data === 'Invalid credentials') {toast.error('Invalid Credentials'); setClick(false); setStatus(false)}
            else if(res.data === 'Internal server error') {toast.error('Interal Server error. Please try again'); setClick(false); setStatus(false)}
            else{

                localStorage.setItem('socio', res.data);
                toast.success('Login Success');
                navigate('/');
                window.location.reload();

            }
            
        })
    }

  return (
    <div>
        <div className="h-screen py-20 p-4 md:p-20 lg:p-32">
            <div className="max-w-sm bg-white rounded-lg overflow-hidden shadow-lg mx-auto">
                <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-2">Welcome Back!</h2>
                    <p className="text-gray-700 mb-6">Please sign in to your account</p>
                    <form>
                        <div className="mb-4">
                            <label className="block text-gray-700 font-bold mb-2" htmlFor="username">Mail</label>
                            <input value={mail} onChange={e => setMail(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="username" type="text" placeholder="" />
                        </div>
                        <div className="mb-6">
                            <label className="block text-gray-700 font-bold mb-2" htmlFor="password">Password</label>
                            <input value={password} onChange={e => setPassword(e.target.value)} className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" id="password" type="password" placeholder="" />
                        </div>
                        <div className="flex items-center justify-between">
                            <button disabled={click && !status ? true : false} onClick={handleLogin} className="bg-black text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" type="button">{click && !status ? 'Logging in...': 'Login'}</button>
                            <a className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800" href="#">
                                Forgot Password?
                            </a>

                        </div>
                        <p className="text-sm font-light text-gray-500 dark:text-gray-400 mt-3">Don't have an account? <a
                            className="font-medium text-blue-600 hover:underline dark:text-blue-500" href="/register">Register here</a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    

    </div>
  )
}

export default Login