const jwt = require('jsonwebtoken')

const fetchuser = async(req, res) => {
    const {token} = await req.body

    try {
        res.send(jwt.verify(token, 'manishankar2001'))
        
    } catch (error) {
        
    }

}

module.exports = fetchuser