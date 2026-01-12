import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Moment from 'react-moment'
import { useNavigate } from 'react-router-dom'

const Post1 = ({user, profile}) => {
    const [posts, setPosts] = useState([])
    const navigate = useNavigate()
    const [comment, setComment] = useState('')
    const[postsStatus, setPostsStatus] = useState(false)

    const [likeClick, setLikeClick] = useState(false);
    const [likeStatus, setLikeStatus] = useState(false);



    const fetchPosts = async() => {
        axios.get('https://social-media-server-weld.vercel.app/posts')
        .then(res => {
          if(res.data === 'Failed to get posts'){
            window.alert(res.data)
          }
          else if(res.data === 'Internal server error'){
            window.alert(res.data)
          }
          else{
            setPostsStatus(true)
            setPosts(res.data)
          }
        })
    }

    const handleComment = (id) => {
        user && axios.post('https://social-media-server-weld.vercel.app/comment', {comment : comment, user : user, post : id})
        .then(res => {
            setComment('')
        })
    }

    const handleSave = async(postId) => {
      const response = await axios.post('https://social-media-server-weld.vercel.app/save', {postId, user})
      const updatedPosts = posts.map(post => {
        if(post._id === postId){
          return {...post, saves : response.data.saves}
        }
        return post;
      })
      setPosts(updatedPosts)
    }

    useEffect(() => {
        fetchPosts()
    }, [])
    
    const likePost = async(postId) => {
        setLikeClick(true);
        const response = await axios.post('https://social-media-server-weld.vercel.app/like', {postId, user})
        const updatedPosts = posts.map(post => {
            if (post._id === postId) {
              return { ...post, likes: response.data.likes };
            }
            return post;
        });

        setPosts(updatedPosts);
        setLikeStatus(true);
    
    }
  return (
    <div className=' flex flex-col justify-center items-center px-3 lg:px-0'>

    { postsStatus ? posts.map(post => (
        <div className='  w-full lg:w-[500px] bg-white border border-gray-300 rounded-md '>
            <div className="flex flex-row px-2 py-3 mx-3">
                <div className="w-auto h-auto rounded-full border-2 border-green-500">
                    <img className="w-12 h-12 object-cover rounded-full shadow cursor-pointer" alt="User avatar" src={post?.author?.profileUrl} />
                </div>
                <div className="flex flex-col mb-2 ml-4 mt-1">
                    <a href={`user/${post?.author?._id}`} className=' cursor-pointer'><div className="text-gray-600 text-sm font-semibold">{post?.author?.firstname} {post?.author?.lastname}</div></a>
                        <div className="flex w-full mt-1"> 
                            <div className="text-gray-400 font-thin text-xs">
                                    • {<Moment fromNow>{post?.createdAt}</Moment>}
                            </div>
                        </div>
                </div>
            </div>

            <div className="border-b border-gray-100"></div> 
            <div className="text-gray-400 font-medium text-sm mb-1 mt-6 mx-3 px-2">
                <img className="rounded w-full" src={post.image ? post.image : null} />
            </div>
            <div className="text-gray-500 text-sm mb-6 mx-3 px-2">{post.content}</div>


            <div className="flex justify-end w-full mt-1 pt-2 pr-5">
                <span className="transition ease-out duration-300 hover:bg-blue-50 bg-blue-100 w-8 h-8 px-2 py-2 text-center rounded-full text-blue-400 cursor-pointer mr-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="14px" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"></path>
                    </svg>
                </span>
                <span className="bg-white transition ease-out duration-300 hover:text-red-500 border w-8 h-8 px-2 pt-2 text-center rounded-full text-gray-400 cursor-pointer mr-2">
                        <button onClick={() => handleSave(post._id)} className=' flex justify-center items-center gap-2'><img src={post.saves.includes(user) ? 'https://cdn-icons-png.flaticon.com/128/102/102279.png': 'https://cdn-icons-png.flaticon.com/128/5662/5662990.png'} width='15' height='15' /></button>
                </span>
                <span className="transition ease-out duration-300 hover:bg-gray-50 bg-gray-100 h-8 w-8 px-2 py-2 text-center rounded-full text-gray-100 cursor-pointer">
                    <button onClick={() => likePost(post._id)} className=''><img src={post.likes.includes(user) ? 'https://cdn-icons-png.flaticon.com/128/739/739231.png' : 'https://cdn-icons-png.flaticon.com/128/126/126473.png'} width='15' height='15' /><p>{post.likes.length > 0 ? post.likes.length : ''}</p>Like</button>
                </span>
            </div>

            <div className="flex w-full border-t border-gray-100">
                <div className="mt-3 mx-5 flex flex-row text-xs">
                <div className="flex text-gray-700 font-normal rounded-md mb-2 mr-4 items-center"><a href={`/comment/${post._id}`}> Comments</a>:<div className="ml-1 text-gray-400 text-ms"> {post?.comments} </div></div>
                        <div className="flex text-gray-700 font-normal rounded-md mb-2 mr-4 items-center">Saves: <div className="ml-1 text-gray-400 text-ms"> {post?.saves.length}</div></div>
                </div>
                <div className="mt-3 mx-5 w-full flex justify-end text-xs">
                    <div className="flex text-gray-700  rounded-md mb-2 mr-4 items-center">Likes: <div className="ml-1 text-gray-400 text-ms"> {post?.likes.length}</div></div>
                </div>
            </div>

            <div className="relative flex items-center self-center  p-4 overflow-hidden text-gray-600 focus-within:text-gray-400">
                <img className=" w-11 h-10 object-cover rounded-full shadow cursor-pointer" alt="User avatar" src={profile && profile} /> 
                    <span className="absolute inset-y-0 right-0 flex items-center pr-6">
                        <button type="submit" onClick={() => handleComment(post._id)} className="p-1 focus:outline-none focus:shadow-none hover:text-blue-500">
                            <img src='https://cdn-icons-png.flaticon.com/128/11455/11455103.png' className=' h-5 w-auto' />
                        </button>
                    </span>
                <input type="text" className="w-full py-2 pl-4 pr-10 text-sm rounded-md bg-gray-100 border border-transparent appearance-none rounded-tg placeholder-gray-400 focus:bg-white focus:outline-none focus:border-blue-500 focus:text-gray-900 focus:shadow-outline-blue" placeholder="Post a comment..." autocomplete="off" />
            </div>
        </div>
        )) : ''}
    </div>
  )
}

export default Post1