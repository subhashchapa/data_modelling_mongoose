import mongoose from 'mongoose'


const todoSchema=new mongoose.Schema({
  content : {
    type :String,

  },
  complete: {
    type: boolean,
    default: false;
  },
  createdBy:{
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  subTodos: [
    {
    type : mongoose.Schema.Types.ObjectId,
    ref: "User"   //this should be same model name
    }
  ] //arrays of sub-todos

},{timestamps:true})


exportconst Todo = mongoose.model("Todo",todoSchema)