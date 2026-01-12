const  Posts = require('../models/post')
const Users = require('../models/user')
const profile = async(req, res) => {
    const {userId} = await req.params;
    const posts = await Posts.find({author : userId}).populate(['author']) 
    const user = await Users.findById(userId).populate(['followers', 'following'])
    let likes = 0;
    await posts.forEach(post => {
        likes += post.likes.length
    })

    await res.send({posts : posts, user : user, likes : likes});
}

module.exports = profile