const user = require('../models/user')

async function register(req, res){
    const {firstname, lastname, mail, password} = await req.body


    const findUser = await user.findOne({mail : mail})

    if(findUser) res.send('User found')
        
    else{
        await user.create({firstname, lastname, mail, password})
        .then((data, err) => {
            if(data) res.send(data)
            else res.send('Failed to create')
        })
            
    }


     

}

module.exports = register