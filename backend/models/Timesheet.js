const mongoose = require('mongoose');
const TimesheetSchema = new mongoose.Schema({
  employee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: String, required: true },
  tasks: { type: String },
  hours: { type: Number, default: 0 },
  rating: { type: Number, min:1, max:5 },
  isLocked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});
TimesheetSchema.index({ employee:1, date:1 }, { unique: true });
module.exports = mongoose.model('Timesheet', TimesheetSchema);
