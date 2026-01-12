const Posts = require('../models/post')

const totalPosts = async(req, res) => {
    const {id} = await req.body

    const posts = await Posts.find({author : id})
    res.json({postCount : posts.length})
    

    
}

module.exports = totalPosts;