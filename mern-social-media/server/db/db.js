const mongoose = require('mongoose')

const dbConnect = () => {
    mongoose.connect('mongodb+srv://manishankar:Newpassword123@cluster0.ii5gstz.mongodb.net/social-media')
    .then(() => console.log('Connected to database'))

}

module.exports =  dbConnect