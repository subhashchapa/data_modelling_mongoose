import mongoose from 'mongoose'

const categorySchema= new mongoose.Schema({
  name:{
    type: String,
    required: true
  }
},{timestamps : true});

export category = new mongoose.model("category",categorySchema)