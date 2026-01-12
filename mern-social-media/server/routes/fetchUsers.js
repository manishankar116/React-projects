const Users = require("../models/user")

const fetchUsers = async(req, res) => {
    res.send(await Users.find())
}

module.exports = fetchUsers;