const mongoose = require('mongoose');

mongoose.connect('mongodb+srv://manishankar:Newpassword123@cluster0.ii5gstz.mongodb.net/Telegram')
.then(() => console.log('Connected to database'))

const Schema = mongoose.Schema({
    name : String,
    password : String
})

const modal = mongoose.model('auth', Schema);

module.exports = modal