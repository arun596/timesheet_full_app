const jwt = require('jsonwebtoken');
const User = require('../models/User');
module.exports = async (req,res,next) => {
  const token = req.header('Authorization')?.split(' ')[1];
  if(!token) return res.status(401).json({ message:'No token' });
  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'change_this_secret');
    const user = await User.findById(decoded.id).select('-passwordHash');
    if(!user) return res.status(401).json({ message:'Invalid token' });
    req.user = user;
    next();
  }catch(err){ return res.status(401).json({ message:'Token invalid' }); }
};
