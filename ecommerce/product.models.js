import mongoose from 'mongoose'

const productSchema=new mongoose.Schema({
  description:{
    type: String,
    required : true
  },
  name : {
    required : true,
    type: String
  },
  productImages: {
    type: String   //we don't store images directly in database...we will store urls where images will be stored in some cloud
  },
  price: {
    type: Number,
    default: 0
  },
  stock: {
    type: Number,
    default: 0
  },
  category : {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category"
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
},{timestamps : true});

export const product=new mongoose.model("product", productSchema)