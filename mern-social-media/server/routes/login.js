const user = require("../models/user")
const jwt = require('jsonwebtoken')

async function login(req, res){
    const {mail, password} = await req.body
    console.log(req.body);

    try {

        const findUser = await user.findOne({mail : mail})

        if(findUser && findUser.password === password) {

            const token = await jwt.sign({findUser}, 'manishankar2001')
           
            await res.send(token)
            
        }
        else {res.send('Invalid credentials')}


    } catch (error) {
        res.send('Internal server error')
    }
}

module.exports = login