const Post = require('../models/post')

const savedPosts = async(req, res) => {
    const {user} = await req.params

    res.send(await Post.find({author : user}).populate('saves'))
}

module.exports = savedPosts