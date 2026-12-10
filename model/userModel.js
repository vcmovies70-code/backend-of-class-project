const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
     name: {
    type: String,
    required: true,

  },
    username: {
    type: String,
    required: true,
    unique: true
  },
    email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phoneNumber: {
    type: String,
    required: true
},
state:{
    type: String,
    required: true
},
country:{
    type: String,
    required: true
},
profileImage: {
    type: String,
    required: false
},
sex: {
    type: String,
    required: true,
    enum: ['male', 'female', 'other'],
},
dateOfBirth: {
    type: Date,
    required: false
},
},
{
    timestamp: true
},

);

module.exports = mongoose.model('User', userSchema);