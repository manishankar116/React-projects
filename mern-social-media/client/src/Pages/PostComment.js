import axios from 'axios';
import React, { useEffect, useState } from 'react'
import Comment from '../Components/Comment';
import { useParams } from 'react-router-dom';

const PostComment = ({user}) => {

    const [comment, setComment] = useState('')
    const {id} = useParams()

    const [comments, setComments] = useState(null)

    const fetchComments = async() => {
        await axios.get(`https://social-media-server-weld.vercel.app/fetch-comments/${id}`)
        .then(res => {setComments(res.data)})
    }

    useEffect(() => {
        fetchComments();
    }, [])


    const handleComment = (e) => {
        e.preventDefault();
        user && axios.post('https://social-media-server-weld.vercel.app/comment', {comment : comment, user : user._id, post : id})
        .then(res => {
            setComment('')
            setComments([res.data, ...comments])
        })
    }

  return (
    <div>
        <form class="max-w-2xl bg-white rounded-lg border p-2 mx-auto mt-20">
            <div class="px-3 mb-2 mt-2">
                <textarea value={comment} onChange={e => setComment(e.target.value)} placeholder="comment" class="w-full bg-gray-100 rounded border border-gray-400 leading-normal resize-none h-20 py-2 px-3 font-medium placeholder-gray-700 focus:outline-none focus:bg-white"></textarea>
            </div>
            <div class="flex justify-end px-4">
                <button onClick={handleComment} class="px-2.5 py-1.5 rounded-md text-white text-sm bg-indigo-500">Comment</button>
            </div>
        </form>

        <Comment comments={comments} />
    </div>
  )
}

export default PostComment