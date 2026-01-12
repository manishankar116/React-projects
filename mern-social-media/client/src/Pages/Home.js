import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Post from '../Components/Post'
import ProfileCard from '../Components/ProfileCard'
import Friends from '../Components/Friends'
import Navbar from '../Components/Navbar'
import { useNavigate } from 'react-router-dom'
import Post1 from '../Components/Post1'
import BottomNav1 from '../Components/Navbars/BottomNav1'

const Home = () => {
  const [user, setUser] = useState([])
  const [likesCount, setLikesCount] = useState(null)
  const [postCount, setPostCount] = useState(0)
  const navigate = useNavigate();
  
    const fetchUser = async() => {
        const token  = localStorage.getItem('socio')
        if(!token){
          navigate('/login')
        }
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
            console.log(res.data.findUser)

            
          }
        })
      }

      const totalPosts = async() => {
        const id = user?._id
        await axios.post(`https://social-media-server-weld.vercel.app/total-posts`, {id})
        .then(res => setPostCount(res.data.postCount))
      }

      const totalLikes = async() => {
        const id = user?._id
        await axios.post(`https://social-media-server-weld.vercel.app/total-likes`, {id})
        .then(res => setLikesCount(res.data.totalLikes))

      }
      


      useEffect(() => {
        fetchUser();
        user && totalPosts();
        totalLikes();
      }, [])

  return (
    <div className=' bg-gray-100'>

      <div className=' pt-4'>
        <Post1 user={user._id} profile={user.profileUrl}  />
      </div>
    </div>
  )
}

export default Home