const mongoose = require('mongoose')

const commentSchema = new mongoose.Schema({
    post : {type : mongoose.Schema.Types.ObjectId, ref : 'Posts'},
    user : {type : mongoose.Schema.Types.ObjectId, ref : 'Users'},
    comment : String
}, {timestamps : true})

module.exports = mongoose.model('Comments', commentSchema)