
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    role: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100
    },

    location: {
      type: String,
      default: "Not specified",
      trim: true
    },

    jobType: {
      type: String,
      enum: ["Full-time", "Internship", "Part-time", "Contract"],
      default: "Internship"
    },

    status: {
      type: String,
      enum: ["Applied", "Interview", "Selected", "Rejected"],
      default: "Applied"
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    jobLink: {
      type: String,
      default: ""
    },

    notes: {
      type: String,
      maxlength: 1000,
      default: ""
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model(
  "Application",
  applicationSchema
);
