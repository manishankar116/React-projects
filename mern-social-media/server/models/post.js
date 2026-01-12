const mongoose = require('mongoose')

const postSchema = new mongoose.Schema(
    {
        author : {type : mongoose.Schema.Types.ObjectId, ref : 'Users'},
        content : {
            type : String,
            required : true
        },
        image : String,
        saves : [{type : mongoose.Schema.Types.ObjectId, ref : 'Users'}],
        likeCount : {
            type : Number,
            default : 0
        },
        likes : [{type : mongoose.Schema.Types.ObjectId, ref:'Users'}],
        comments : {type : Number, default : 0}
    },
    { timestamps : true }
)
module.exports =  mongoose.model('Posts', postSchema)