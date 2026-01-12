const Posts = require("../models/post")

const totalLikes = async(req, res) => {
    const posts = await Posts.find({author : req.body.id});
    var totalLikes = 0;
    posts.forEach(post => {
        totalLikes += post.likes?.length
    })
    await res.json({totalLikes : totalLikes})
}

module.exports = totalLikes