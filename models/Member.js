// TODO: Define the Member model.

const mongoose = require("mongoose");

const memberSchema = new mongoose.Schema({

    // Which gym does this member belong to?
    gymId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Gym",
        required: true,
        index: true
    },

    // Member's name
    name: {
        type: String,
        required: true,
        trim: true
    },

    // Member's email
    email: {
        type: String,
        lowercase: true,
        trim: true
    },

    // Member's phone number
    phone: {
        type: String,
        required: true,
        trim: true
    },

    // Member's gender
    gender: {
        type: String,
        enum: ["male", "female", "other"]
    },

    // Member's date of birth
    dateOfBirth: {
        type: Date
    },

    // When the member joined the gym
    joiningDate: {
        type: Date,
        default: Date.now
    },

    // Current membership status
    status: {
        type: String,
        enum: ["active", "inactive"],
        default: "active"
    }

}, {
    timestamps: true
});

// Prevent duplicate phone numbers within the same gym
memberSchema.index(
    { gymId: 1, phone: 1 },
    { unique: true }
);

// Export Member model
module.exports = mongoose.model("Member", memberSchema);
