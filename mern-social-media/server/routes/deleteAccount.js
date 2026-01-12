const Users = require('../models/user')

const deleteAccount = async(req, res) => {
    const {userid } = await  req.body 
    await Users.findOneAndDelete({_id : userid})
    .then((data, err) => {
        if(data) res.send(true)
        else res.send(false)
    })
}