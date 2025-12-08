const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
router.get('/me', auth, (req,res)=> res.json(req.user));
router.get('/all', auth, async (req,res)=>{
  const users = await User.find().select('-passwordHash');
  res.json(users);
});
module.exports = router;
