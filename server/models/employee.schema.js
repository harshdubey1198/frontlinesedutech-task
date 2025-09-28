const mongoose = require('mongoose');

const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { 
    countryCode: { type: String, required: true }, 
    number: { type: String, required: true } 
  },
  designation: { type: String, required: true },
  monthlySalary: { type: Number, required: true },
  deleted_at: { type: Date, default: null } 
}, { timestamps: true });

module.exports = mongoose.model('Employee', employeeSchema);
