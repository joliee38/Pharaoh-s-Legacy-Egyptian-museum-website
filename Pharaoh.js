
const mongoose = require("mongoose");

const pharaohSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    dynasty: {
      type: String,
      required: true
    },
    reign: String,
    description: {
      type: String,
      required: true
    },
    image: {
      type: String,
      default: ""
    },
    titles: [String],
    achievements: [String],
    tomb: {
      type: String,
      default: ""
    },
    isPublished: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Pharaoh", pharaohSchema);
