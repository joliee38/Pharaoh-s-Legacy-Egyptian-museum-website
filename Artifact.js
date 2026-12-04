
const mongoose = require("mongoose");

const artifactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      required: true
    },

    description: {
      type: String,
      required: true
    },

    period: String,

    image: {
      type: String,
      default: ""
    },

    location: String,

    material: String,

    isPublished: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Artifact", artifactSchema);
