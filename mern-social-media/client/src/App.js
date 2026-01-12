import './App.css';
import {BrowserRouter, Routes , Route,} from 'react-router-dom';
import Register from './Pages/Register';
import Login from './Pages/Login';
import Home from './Pages/Home';
import CreatePost from './Components/CreatePost';
import { useEffect, useState } from 'react';
import axios from 'axios';
import PostComment from './Pages/PostComment';
import ProfilePage from './Pages/ProfilePage';
import EditProfile from './Pages/EditProfile';
import {Toaster} from 'react-hot-toast'
import NewNav from './Pages/NewNav';
import BottomNav1 from './Components/Navbars/BottomNav1';
import Post1 from './Components/Post1';

function App() {
  const [user, setUser] = useState([])

    const fetchUser = async() => {
        const token  =  localStorage.getItem('socio')

        await axios.post('https://social-media-server-weld.vercel.app/fetchuser', {token})
        .then(res => {
          if(res.data === 'Failed to get user'){
            window.alert(res.data)
          }
          else if(res.data === 'Internal server error'){
            window.alert(res.data)
          }
          else{
            setUser(res.data.findUser)
            
          }
        })
    }


    useEffect(() => {
        fetchUser()
    }, [])

  return (
    <div className=' min-h-screen bg-gray-100'>
      <Toaster />

      <BrowserRouter>
        <Routes>
          <Route path='/register' element={<div><Register /> </div>} />
          <Route path='/login' element={<Login />} />
          <Route path='/' element={<Home user={user} />} />
          <Route path='/createpost' element={<CreatePost />} />
          <Route path='/comment/:id' element={<PostComment user={user} />} />
          <Route path='/user/:userId' element={<ProfilePage user={user?._id}/>} />
          <Route path='/user/:userId/edit' element={<EditProfile />} />
          <Route path='/post1' element={<Post1 />} />


        </Routes>
      </BrowserRouter>
      <BottomNav1 user={user._id}  />

    </div>
  );
}

export default App;
