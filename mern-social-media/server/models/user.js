const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    firstname : {
        type: String,
        required: true
    },
    lastname : {
        type : String,
        required : true
    },
    mail : {
        type : String,
        required : true,
        unique : true,
    },
    password : {
        type : String,
        required : true
    },
    following : [{type : mongoose.Schema.Types.ObjectId, ref : 'Users'}],
    followers : [{type : mongoose.Schema.Types.ObjectId, ref : 'Users'}],
    profileUrl : {type : String, default : 'https://cdn-icons-png.flaticon.com/128/3033/3033143.png'},
    views : [{type : String}],
    verified : {type : Boolean, default : false}
    },
    {timestamps : true}

    
);
module.exports =  mongoose.model('Users', userSchema)