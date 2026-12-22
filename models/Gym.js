// TODO: Define the Gym model.

const mongoose = require("mongoose");

const gymSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true
    },

    phone: {
        type: String,
        required: true
    },

    address: {
        type: String,
        trim: true
    },

    timezone: {
        type: String,
        default: "Asia/Kolkata"
    },

    subscriptionPlan: {
        type: String,
        enum: ["free", "basic", "premium"],
        default: "free"
    },

    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    },
    ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    default: null
},
}, {
    timestamps: true
});

module.exports = mongoose.model("Gym", gymSchema);
