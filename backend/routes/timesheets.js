const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Timesheet = require('../models/Timesheet');
const User = require('../models/User');
router.post('/add', auth, async (req,res)=>{
  try{
    const { date,tasks,hours } = req.body;
    const employee = req.user._id;
    const existing = await Timesheet.findOne({ employee, date });
    if(existing && existing.isLocked) return res.status(403).json({ message:'Locked' });
    const ts = await Timesheet.findOneAndUpdate({ employee, date }, { employee,date,tasks,hours }, { upsert:true, new:true, setDefaultsOnInsert:true });
    res.json(ts);
  }catch(err){ console.error(err); res.status(500).json({ message:'Server error' }); }
});
router.get('/my', auth, async (req,res)=>{
  const list = await Timesheet.find({ employee: req.user._id }).sort({ date:-1 });
  res.json(list);
});
router.get('/all', auth, async (req,res)=>{
  const list = await Timesheet.find().populate('employee','name email');
  res.json(list);
});
router.post('/rate', auth, async (req,res)=>{
  try{
    const { id,rating } = req.body;
    const ts = await Timesheet.findById(id).populate('employee');
    if(!ts) return res.status(404).json({ message:'Not found' });
    if(req.user.role !== 'manager') return res.status(403).json({ message:'Only manager can rate' });
    if(ts.isLocked) return res.status(400).json({ message:'Already rated' });
    ts.rating = rating;
    ts.isLocked = true;
    await ts.save();
    res.json(ts);
  }catch(err){ console.error(err); res.status(500).json({ message:'Server error' }); }
});
module.exports = router;
