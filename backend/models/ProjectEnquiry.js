
import mongoose from "mongoose";

const projectEnquirySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    company: {
      type: String,
      required: true,
      trim: true,
    },
    launchDate: {
      type: Date,
      required: true,
    },
    budgetMin: {
      type: Number,
      required: true,
      min: 1,
    },
    budgetMax: {
      type: Number,
      required: true,
      min: 1,
    },
    selectedServices: {
      type: [String],
      required: true,
      validate: {
        validator: (value) => value.length > 0,
        message: "Select at least one service.",
      },
    },
    summary: {
      type: String,
      default: "",
      maxlength: 5000,
    },
    briefFile: {
      type: String,
      default: "",
    },
    newsletter: {
      type: Boolean,
      default: false,
    },
    status: {
      type: String,
      enum: ["new", "in-progress", "resolved"],
      default: "new",
    },
  },
  { timestamps: true }
);

const ProjectEnquiry = mongoose.model(
  "ProjectEnquiry",
  projectEnquirySchema
);

export default ProjectEnquiry;
