const express = require('express')
const app  = express()
const cors = require('cors')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
require('dotenv').config()

const url = process.env.MongoUrl

mongoose.connect(url).then(() => console.log('Connected Successfully'))

const schema = new mongoose.Schema({
    name : String,
    email : String,
    role : String,
    salary : String,
    Sdate : String,
    ID : String
})

const modal = new mongoose.model('employees', schema)

app.use(express.json())
app.use(cors())

console.log("hiiiiiii");

function generateRandomNumber() {
    const min = 1000000000; // 10-digit number starts from 10^9
    const max = 9999999999; // 10-digit number ends at 10^10 - 1
  
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

app.post('/addemployee', async(req, res) => {
    console.log(req.body);
    console.log('Hello');
    console.log(generateRandomNumber() && generateRandomNumber());
    await modal.create({name : req.body.employeeName, email : req.body.email, role : req.body.role, salary : req.body.salary, Sdate : req.body.date, ID : generateRandomNumber() && generateRandomNumber()})
    .then(() => {
        res.status(200).send('Added Successfully')
    }).catch(err => {
        res.send(401).send('Failed to add') 
    })
})

app.get('/read', async(req, res) => {
    modal.find({}).then(data => res.status(200).send(data))
})

app.delete('/delete/:id', async(req, res) => {
    console.log('jhxvchudvc ');
    await modal.findByIdAndDelete(req.params.id).then(() => res.status(200).send('Deleted Successfully'))
})

app.get('/edit/:id', async(req, res) => {
    await modal.findOne({ _id : req.params.id}).then(data => res.status(200).send(data))
})

app.put('/update/:id', async(req, res) => {
    await modal.findByIdAndUpdate(req.params.id, {name : req.body.employeeName, email: req.body.email, role : req.body.role, salary : req.body.salary, Sdate : req.body.date})
    .then(() => res.status(200).send('Updated Successfully'))
})

app.listen(3002, () => console.log('Server Started'))