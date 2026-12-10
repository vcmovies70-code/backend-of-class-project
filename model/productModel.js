
const mongoose = require('mongoose');
const productSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  images: {
    type: String,   
},
category: {
  type: String,
  enum: ["Electronics", "Clothing", "Books", "Home", "Beauty", "Sports", "Toys", "Other"],
  default: "Other",
},
 price: {
    type: Number,
    required: true,
    
 },
 
},
{ timestamps: true},
);

module.exports = mongoose.model('Product', productSchema);