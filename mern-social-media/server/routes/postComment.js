const Comments = require('../models/comment')
const Posts = require('../models/post');

const postComment = async(req, res)=> {

    const {comment, user, post} = await req.body
    const newComment = await Comments.create({
        comment :comment,
        post : post,
        user: user

    })
    await Posts.findOneAndUpdate({_id : post}, {$inc :{comments : 1}})

    if(newComment) res.send(newComment.populate('user'))
    else res.send('Fail')

}

module.exports = postComment