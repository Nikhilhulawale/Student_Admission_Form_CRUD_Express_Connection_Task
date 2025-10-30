const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  dob: { type: String, required: true },
  gender: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  mobile: { type: String, required: true },
  course: { type: String, required: true },
  address: { type: String, required: true },
  admissionDate: { type: String, default: new Date().toISOString() }
}, { timestamps: true });

module.exports = mongoose.model("Student", studentSchema);
