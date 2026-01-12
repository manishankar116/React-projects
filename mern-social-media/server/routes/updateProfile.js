const Users = require('../models/user')
const jwt = require('jsonwebtoken')
const updateProfile = async(req, res) => {
    const {userId, firstname, lastname, profileData} =await  req.body

    if(profileData !== null){
        await Users.findOneAndUpdate({_id : userId}, {firstname :  firstname, lastname:lastname, profileUrl : profileData})
        .then(async(data, err) => {
            if(data) {
                const findUser = await Users.findOne({_id : userId})
                const token = await jwt.sign({findUser}, 'manishankar2001')
                res.send(token)
            }
            else res.send(false)
        })

    }
    else{
        await Users.findOneAndUpdate({_id : userId}, {firstname : firstname, lastname : lastname})
        .then(async(data, err) => {
            if(data) {
                const findUser = await Users.findOne({_id : userId})
                const token = await jwt.sign({findUser}, 'manishankar2001')
                res.send(token)
            }
            else res.send(false)
        })
    }
    
} 

module.exports = updateProfile