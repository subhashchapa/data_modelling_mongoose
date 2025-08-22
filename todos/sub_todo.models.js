import mongoose from 'mongoose';

const subTodoSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true;
  },
  complete{
    type: Boolean,
    default: false
  },
  createBy: {
    type : mongoose.Scheam.Types.ObjectId,
    ref : "User"
  }
}, { timestamps: true });

export const SubTodo = new mongoose.model('SubTodo', subTodoSchema);
