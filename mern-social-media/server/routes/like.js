const Posts = require('../models/post')

const like = async(req, res) => {
    const {postId, user} = await req.body
    const post = await Posts.findById(postId);
    if(post.likes.includes(user)){
        const unlike = await Posts.findOneAndUpdate({_id : postId}, {$pull : {likes : user}}, {new : true})
        res.json({likes :unlike.likes})
    }
    else{
        const like = await Posts.findOneAndUpdate({_id : postId}, {$push : {likes : user}}, {new : true})
        res.json({likes :like.likes})
    }
    
}

module.exports = like;