import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
  {
    //its a function taking object as parameter

    //u can declare in online like "username: string but if u declare them as objects then you can use multiple features"

    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: true,
      minlength: [6, 'Password must be at least 6 characters long'],
    },
  },
  { timestamps: true }
); //createdAt and updatedAt

export const User = mongoose.model('User', userSchema); //mongodb follow a standard where it make User-->users  (adds 's' and lowercase)--->users is a model name
