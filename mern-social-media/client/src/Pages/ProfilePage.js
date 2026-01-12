import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Moment from 'react-moment';
import toast from 'react-hot-toast';

const ProfilePage = ({user}) => {

    const {userId} = useParams();
    const [posts, setPosts] = useState(null)
    const [follow, setFollow] = useState(false);
    const [profileUser, setProfileUser] = useState(null)
    const [likes, setLikes] = useState(0)
    const [tab, setTab] = useState('posts')
    const [liked, setLiked] = useState(null)
    const [saved, setSaved] = useState(null)


    const navigate = useNavigate();

    const profile = () => {
        userId && axios.get(`https://social-media-server-weld.vercel.app/profile/${userId}`)
        .then(res => {
            setPosts(res.data.posts)
            setProfileUser(res.data.user)
            setLikes(res.data.likes)

        })
    }


    const handleTab = (tab) => {
        setTab(tab)
    }

    const handleFollow = async(userid) => {
        await console.log(userid, user)
        await axios.post('https://social-media-server-weld.vercel.app/follow',{userid, user})
        .then((res) => {
            if(res) window.location.reload(false)
        });
    }

    const handleLogout = () => {
        localStorage.removeItem('socio')
        navigate('/login', {replace : true})
        window.location.reload();
        toast.success('Loggedout Successfully')
    }

    const likedPosts = () => {
        user && axios.get(`https://social-media-server-weld.vercel.app/liked/${user}`)
        .then(res => setLiked(res.data))

    }

    const savedPosts = () => {
        user && axios.get(`https://social-media-server-weld.vercel.app/saved/${user}`)
        .then(res => setSaved(res.data))
    }
    

    useEffect(() => {
        profile();
        likedPosts();
        savedPosts()
    }, [])

    const likePost = async(postId) => {
        const response = await axios.post('https://social-media-server-weld.vercel.app/like', {postId, user})
        const updatedPosts = posts.map(post => {
            if (post._id === postId) {
              return { ...post, likes: response.data.likes };
            }
            return post;
        });

        setPosts(updatedPosts);
    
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

  return (
    <div>
    {  posts && profileUser ? 
        <div className="bg-white md:mx-auto rounded shadow-xl w-full md:w-1/2 overflow-hidden">
        <div className="h-[140px] bg-gradient-to-r from-cyan-500 to-blue-500"></div>
        <div className="px-5 py-2 flex flex-col gap-3 pb-6">
            <div className="h-[90px] shadow-md w-[90px] rounded-full border-4 overflow-hidden -mt-14 border-white"><img src={profileUser?.profileUrl} /></div>
            <div className="">
            <h3 className="text-xl text-slate-900 relative font-bold leading-6">{profileUser?.firstname} {profileUser?.lastname}</h3>
            </div>
            {userId !== user ?
                <div className="flex gap-2">
                    <button type="button" className="inline-flex w-auto cursor-pointer select-none appearance-none items-center justify-center space-x-1 rounded border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-800 transition hover:border-gray-300 active:bg-white hover:bg-gray-100 focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300">Send Message</button>
                    <button onClick={() => handleFollow(profileUser._id)} className="inline-flex w-auto cursor-pointer select-none appearance-none items-center justify-center space-x-1 rounded border border-gray-200 bg-black px-3 py-2 text-sm font-medium text-white transition    focus:outline-none focus:ring-2" >{profileUser?.followers?.length > 0 ? 'Following' : 'Follow'}</button>
                </div> : 
                <div className=' flex justify-between'>
                    <div className=' flex gap-2'>
                        <a href={`/user/${userId}/edit`}><button className="inline -flex w-auto cursor-pointer select-none appearance-none items-center justify-center space-x-1 rounded border border-gray-200 bg-black px-3 py-2 text-sm font-medium text-white transition    focus:outline-none ">Edit Profile</button> </a>
                        <a href='/createpost'><button className="inline -flex w-auto cursor-pointer select-none appearance-none items-center justify-center space-x-1 rounded border border-gray-200 bg-black px-3 py-2 text-sm font-medium text-white transition    focus:outline-none focus:ring-2">Create Post</button></a>
                    </div>
                    <button onClick={handleLogout} className="inline -flex w-auto cursor-pointer select-none appearance-none items-center justify-center space-x-1 rounded border border-gray-200 bg-red-700 px-3 py-2 text-sm font-medium text-white transition     focus:outline-none focus:ring-2">Logout</button>
                </div>

            }
            <p className=' text-green-600 bg-green-100 w-fit p-1 rounded-md text-sm'>Member since <Moment format="D MMM YYYY" withTitle>
                {profileUser?.createdAt}
            </Moment></p>
            <div className=' flex w-full justify-evenly'>
                <p>Posts <span className=' font-bold'>{posts?.length}</span></p>
                <p>Likes <span className=' font-bold'>{likes && likes}</span></p>
                <p>Followers <span className=' font-bold'>{profileUser?.followers?.length}</span></p>
            </div>
            <div className=' flex gap-3'>
                <h4 onClick={() => handleTab('posts')} className="text-md font-medium leading-3 cursor-pointer"><span className={tab === 'posts' ? 'underline' : null}>Posts</span></h4>
                <h4 onClick={() => handleTab('followers')} className="text-md font-medium leading-3 cursor-pointer"><span className={tab === 'followers' ? 'underline' : null}>{userId === user ? 'Followers' : null}</span></h4>
                <h4 onClick={() => handleTab('following')} className="text-md font-medium leading-3 cursor-pointer"><span className={tab === 'following' ? 'underline' : null}>{userId === user ? 'Following' : null}</span></h4>
                <h4 onClick={() => handleTab('saved')} className="text-md font-medium leading-3 cursor-pointer"><span className={tab === 'saved' ? 'underline' : null}>{userId === user ? 'saved' : null}</span></h4>

            </div>
            
            
            {tab === 'posts' && 
                posts?.map(post => (
                <div className=' w-full  bg-white border border-gray-300 rounded-md' key={post._id}>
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
                    <div className="text-gray-500 text-sm mx-3 px-2">{post.content}</div>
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
                                <div className="flex text-gray-700 font-normal rounded-md mb-2 mr-4 items-center">Comments:<div className="ml-1 text-gray-400 text-ms"> {post?.comments}</div></div>
                            <div className="flex text-gray-700 font-normal rounded-md mb-2 mr-4 items-center">Saves: <div className="ml-1 text-gray-400 text-ms"> {post?.saves.length}</div></div>
                        </div>
                        <div className="mt-3 mx-5 w-full flex justify-end text-xs">
                            <div className="flex text-gray-700  rounded-md mb-2 mr-4 items-center">Likes: <div className="ml-1 text-gray-400 text-ms"> {post?.likes.length}</div></div>
                        </div>
                    </div>
                </div>
                
            )) 

            }
            {
                tab === 'followers' && userId === user &&
                <div>
                    { profileUser.followers.length > 0 ? profileUser?.followers?.map(friend => (
                    <div className="p-3 flex items-center justify-between border-t cursor-pointer hover:bg-gray-200">
                        <div className="flex items-center">
                            <img className="rounded-full h-10 w-10" src={friend.profileUrl} />
                            <div className="ml-2 flex flex-col">
                                <div className="leading-snug text-sm text-gray-900 font-bold">{friend.firstname} {friend.lastname}</div>
                                <div className="leading-snug text-xs text-gray-600">Joined on {friend.createdAt}</div>
                            </div>
                        </div>
                    </div>
                    )) : <p className=' w-full justify-center items-center mt-4'>No followers to show</p>
                    }
                </div>
            }
            {
                tab === 'following' && userId === user &&
                <div>
                    { profileUser.following.length > 0 ? profileUser?.following?.map(friend => (
                    <div className="p-3 flex items-center justify-between border-t cursor-pointer hover:bg-gray-200">
                        <div className="flex items-center">
                            <img className="rounded-full h-10 w-10" src={friend.profileUrl} />
                            <div className="ml-2 flex flex-col">
                                <div className="leading-snug text-sm text-gray-900 font-bold">{friend.firstname} {friend.lastname}</div>
                                <div className="leading-snug text-xs text-gray-600">Joined on {friend.createdAt}</div>
                            </div>
                        </div>
                    </div>
                    )) : <p className=' w-full justify-center items-center mt-4'>No followings to show</p>
                    }
                </div>
            }
            {tab === 'saved' && 
                <div>Failed to fetch saved records</div>
            }
        </div>
        </div>
    : <p className=' flex justify-center items-center h-screen'>Loading</p>}
    </div>
  )
}

export default ProfilePage