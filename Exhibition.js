
const mongoose = require("mongoose");

const exhibitionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    location: {
      type: String,
      required: true
    },

    startDate: {
      type: Date,
      required: true
    },

    endDate: {
      type: Date,
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    artifacts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Artifact"
      }
    ],

    isPublished: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Exhibition", exhibitionSchema);
