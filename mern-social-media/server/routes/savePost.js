const Posts = require('../models/post')

const savePost = async(req, res) => {
    const {postId, user} = await req.body;

    const post = await Posts.findById(postId)

    if(post.saves.includes(user)){
        
        const unSave = await Posts.findOneAndUpdate({_id : postId}, {$pull : {saves : user}}, {new : true})
        res.json({saves : unSave.saves})
    }
    else{

        const save = await  Posts.findOneAndUpdate({_id : postId}, {$push : {saves : user}}, {new : true})
        res.json({saves : save.saves})


    }
}

module.exports = savePost