import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    diagnosedwith: {
      type: String,
      required: true,
    },
    address: {},
  },
  { timestamps: true }
);

export const Patient = mongoose.model('Patient', patientSchema);
