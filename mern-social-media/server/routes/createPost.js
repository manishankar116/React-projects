const  post = require("../models/post")
const jwt = require('jsonwebtoken')

const createPost = async(req, res) => {
    const {token, description, base64String} = await req.body

    try {
        const userId = await jwt.verify(token, 'manishankar2001').findUser._id
        await post.create({author : userId, content : description, image : base64String})
        .then((data, err) => {
            if(data) res.send('Created Successfully')
            else {
                res.send('Falied to create')
            }
        })
    } catch (error) {
        res.send(error)
    }

}

module.exports = createPost