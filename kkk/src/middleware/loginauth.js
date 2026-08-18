const jwt = require('jsonwebtoken');
const { User } = require('../models');
const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey';
const loginmiddlewar=async(req, res, next)=>{
    try {
        const token =req.header('Authorization').replace('Bearer ', "")
        const decoded=jwt.verify(token,JWT_SECRET)
         const user = await User.findByPk(decoded.id);
       if(!user){
        throw new Error()

       }
       req.user=user
       req.token=token 
       next()
    } catch (error) {
        res.status(401).send({ error: 'Please authenticate.' });
    }
}
module.exports = loginmiddlewar;
