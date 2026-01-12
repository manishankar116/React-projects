const Post = require('../models/post')

const likedPosts = async(req, res) => {
    const {user} = await req.params

    res.send(await Post.find({author : user}).populate('likes'))
}

module.exports = likedPosts