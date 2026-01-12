const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const bodyParser = require('body-parser')
const jwt = require('jsonwebtoken')
const bcrypt= require('bcrypt')

app.use(express())
app.use(express.json())
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({
  extended: true
}));

mongoose.connect('mongodb+srv://manishankar:Newpassword123@cluster0.ii5gstz.mongodb.net/Blog').then(() => console.log('COnnected Sucessfully'))

const userSchema = mongoose.Schema({
    Username : String,
    Email : String,
    Password : String 
})

const model = mongoose.model('Users', userSchema)

const checkState = Cookies.get('isLoggedIn');
console.log(checkState)

app.post('/register', async(req, res) => {
    await model.findOne({Email : req.body.email})
    .then(user => {
        if(user){
            res.json('user exists')
        }
        else{
            model.create({Username : req.body.name, Email : req.body.email, Password : req.body.password})
            .then(() => {
                res.json('registered successfully')
        })
        }
    })

    
})

app.post('/login', async(req, res) => {
    await model.findOne({Email : req.body.email})
    .then(user => {
        
        if(user){
            if(user.Password == req.body.password){
                res.json('matched')
            } else{
                res.json('not matched')
            }
        }else{
            res.json('not found')
        }
    })
    
})

app.listen(3001, () => console.log('server started at 3001'))