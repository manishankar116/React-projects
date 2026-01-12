const Posts = require('../models/post')

const fetchPosts = async(req, res) => {
    
    res.send(await Posts.find().populate(['author', 'saves']))
}

module.exports = fetchPosts