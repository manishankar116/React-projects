const express = require('express')
const app  = express();
const cors = require('cors')
const bodyParser = require('body-parser')
const mongoose = require('mongoose')
app.use(cors())
app.use(express.json())

mongoose.connect('mongodb+srv://manishankar:Newpassword123@cluster0.ii5gstz.mongodb.net/Blog').then(() => console.log('Connected to database Successfully'))
const Schema = new mongoose.Schema({
    title : String,
    url : String,
    summary : String,
    username : String,
    profile : String,
    category : String,
    description : String,
    uid : String,
    time : Number,
    comments : Array
})

const model  = mongoose.model('Posts', Schema);

app.post('/create', async(req, res) => {
    const {title, summary, description, username, profile, category, url, uid, time} = req.body
    await model.create({title : title, summary : summary,  description : description, username : username, profile : profile, category : category, url : url, uid : uid, time : time, comments : []})
    .then(() => res.status(200).json({message : 'created'})) 
})

app.get('/read', async(req, res) => {
    await model.find({}).then((data) => res.status(200).send(data))
})

app.post('/updatearray', async(req, res) => {
    const item = req.body
    model.findOneAndUpdate({ _id : '64a821aaf04e948a195510c9' },
    {$push : {comments : item}}
    ).then((data) => {
        res.status(200).send(data)
        
    })
})

app.post('/post', (req, res) => {
    const {id} = req.body
    model.findById({_id : id}).then((data) => {
        if(data){
            res.status(200).send(data)
        }
        else{
            res.status(404)
        }
    })
})



app.listen(3001, () => console.log('Connected to server'))