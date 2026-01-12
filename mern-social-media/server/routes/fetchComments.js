const Comments = require('../models/comment')
const fetchComments = async(req, res) => {
    const comments = await Comments.find({post : req.params.id}).populate(['user', 'post'])
    res.send(comments)

}

module.exports = fetchComments