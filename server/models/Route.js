import mongoose from "mongoose";

const routeSchema = new mongoose.Schema(
  {
    routeName: {
      type: String,
      required: true,
      trim: true,
    },

    routeNumber: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    startPoint: {
      type: String,
      required: true,
      trim: true,
    },

    endPoint: {
      type: String,
      required: true,
      trim: true,
    },

    stops: [
      {
        name: {
          type: String,
          required: true,
          trim: true,
        },
        latitude: {
          type: Number,
          required: true,
        },
        longitude: {
          type: Number,
          required: true,
        },
      },
    ],

    status: {
      type: String,
      enum: ["active", "inactive"],
      default: "active",
    },
  },
  {
    timestamps: true,
  }
);

const Route = mongoose.model("Route", routeSchema);

export default Route;