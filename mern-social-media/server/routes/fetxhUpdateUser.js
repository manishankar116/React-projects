const Users = require('../models/user')

const fetchUpdateUser = async(req, res) => {
    
    const {userId} = await req.params
    res.send(await Users.findById(userId))
}

module.exports = fetchUpdateUser;