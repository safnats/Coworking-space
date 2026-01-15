const mongoose = require('mongoose')

const workingspaceschema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  category: {
    type: String,
    required: true
  },

  imageurl: {
    type: String,
    required: true
  },

  location: {
    type: String,
    default: ""
  },

  pricing1: {
    type: String,
    default: ""
  },

  pricing2: {
    type: String,
    default: ""
  },

  amenities: {
    type: String,
    default: ""
  },

  status: {
    type: String,
    default: "pending"
  },

  bought: {
    type: String,
    default: ""
  },

  userEmail: {
    type: String,
    required: true
  }
})

const workspace = mongoose.model("workspace", workingspaceschema)

module.exports = workspace
