
import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    client: {
      type: String,
      default: "",
      trim: true,
    },
    industry: {
      type: String,
      default: "",
      trim: true,
    },
    year: {
      type: String,
      default: "",
    },
    color: {
      type: String,
      default: "orange",
    },
    initials: {
      type: String,
      default: "",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    metric: {
      type: String,
      default: "",
    },
    description: {
      type: String,
      required: true,
    },
    challenge: {
      type: String,
      default: "",
    },
    solution: {
      type: String,
      default: "",
    },
    outcomes: [
      {
        value: String,
        label: String,
      },
    ],
    deliverables: {
      type: [String],
      default: [],
    },
    tech: {
      type: [String],
      default: [],
    },
    image: {
      type: String,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Project = mongoose.model("Project", projectSchema);

export default Project;
