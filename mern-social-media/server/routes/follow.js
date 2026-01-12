const Users = require('../models/user')

const follow =  async(req, res) => {
    const {userid, user} = await req.body;

    const adminUser  = await Users.findOne({_id : user})
    const postUser = await Users.findOne({_id : userid})

    if(adminUser?.following.includes(userid)){
        await Users.findOneAndUpdate({_id : user}, {$pull : {following : userid}})
        await Users.findOneAndUpdate({_id : userid}, {$pull : {followers : user}})
        await res.send(true)
    
    }

    else{
        await Users.findOneAndUpdate({_id : user}, {$push : {following : userid}})
        await Users.findOneAndUpdate({_id : userid}, {$push : {followers : user}})
        await res.send(true)
    }

}


module.exports = follow