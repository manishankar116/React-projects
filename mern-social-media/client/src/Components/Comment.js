import React from 'react'
import Moment from 'react-moment'

const Comment = ({comments}) => {

  return (
    <div>
        <div class="antialiased mx-auto max-w-screen-sm">
        <h3 class="mb-4 text-lg font-semibold text-gray-900">Comments</h3>

            <div class="space-y-4">
                {
                    comments  && 
                    comments.map(comment => (
                        <div class="flex" key={comment._id}>
                            <div class="flex-shrink-0 mr-3">
                                <img class="mt-2 rounded-full w-8 h-8 sm:w-10 sm:h-10" src={comment?.user?.profileUrl} alt="" />
                            </div>

                            <div class="flex-1 border rounded-lg px-4 py-2 sm:px-6 sm:py-4 leading-relaxed">
                                <strong>{comment?.user?.firstname} {comment?.user?.lastname}</strong> <span class="text-xs text-gray-400">{<Moment fromNow={comment?.createdAt}></Moment>}</span>
                                <p class="text-sm">
                                    {comment.comment}
                                </p>

                            </div>
                        </div>
                    ))
                }
            </div>
        </div>
    </div>
  )
}

export default Comment