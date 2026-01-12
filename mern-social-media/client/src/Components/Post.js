import axios from 'axios'
import React, { useEffect, useState } from 'react';
import Moment from 'react-moment';
import { useNavigate } from 'react-router-dom';

const Post = ({user}) => {

    const [posts, setPosts] = useState([])
    const navigate = useNavigate()
    const[postsStatus, setPostsStatus] = useState(false)

    const [likeClick, setLikeClick] = useState(false);
    const [likeStatus, setLikeStatus] = useState(false);

    const [saveClick, setSaveClick] = useState(false);
    const [saveStatus, setSaveStatus] = useState(false);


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

    const newComment = (id) => {
        navigate(`/comment/${id}`)
    }


  return (
    <div className=' mr-5 min-w-fit'>
        {postsStatus ?
            posts.map(post => (
                <div className=' lg:pr-0 w-[450px] bg-white p-3 mt-2' key={post._id}>
                    <div className=' flex items-center gap-3'>
                        <img src={post?.author?.profileUrl}  className=' rounded-full w-11 h-11 object-cover' />
                        <span>
                            <a href={`user/${post?.author?._id}`} className=' cursor-pointer'><p className=' font-bold text-sm'>{post?.author?.firstname} {post?.author?.lastname}</p></a>
                            <p className=' text-xs'>{<Moment fromNow>{post?.createdAt}</Moment>}</p>
                        </span>
                    </div>
                    <div className=' mt-3'>
                        <p className=' mb-3'>{post.content}</p>
                        <img src={post.image ? post.image : null} className=' w-full h-50' />
                    </div>
                    <div className=' mt-5 flex justify-around items-center text-sm'>
                        <button onClick={() => likePost(post._id)} className=' flex justify-center items-center gap-2'><img src={post.likes.includes(user) ? 'https://cdn-icons-png.flaticon.com/128/739/739231.png' : 'https://cdn-icons-png.flaticon.com/128/126/126473.png'} width='15' height='15' /><p>{post.likes.length > 0 ? post.likes.length : ''}</p>Like</button>
                        <button onClick={() => newComment(post._id)} className=' flex justify-center items-center gap-2'><img src='https://cdn-icons-png.flaticon.com/128/1380/1380338.png' width='15' height='15' />{post.comments > 0 ? post.comments : null} Comment</button>
                        <button onClick={() => handleSave(post._id)} className=' flex justify-center items-center gap-2'><img src={post.saves.includes(user) ? 'https://cdn-icons-png.flaticon.com/128/102/102279.png': 'https://cdn-icons-png.flaticon.com/128/5662/5662990.png'} width='15' height='15' />{post.saves?.length > 0 ? post.saves?.length : ''}  Save</button>
                    </div>
                </div>
            )) : <p className=' font-semibold flex justify-center items-center h-screen'>Fetching posts...</p>
        }
    </div>
  )
}

export default Post