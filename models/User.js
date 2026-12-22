// TODO: Define the User model.
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true,
        minlength: 8,
        select: false
    },

    role: {
        type: String,
        enum: ["owner"],
        default: "owner"
    },

    gymId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Gym",
        required: true
    }

}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre("save", async function () {

    if (!this.isModified("password")) return;

    const bcrypt = require("bcryptjs");

    this.password = await bcrypt.hash(this.password, 12);

});

// Compare password during login
userSchema.methods.comparePassword = async function (enteredPassword) {

    const bcrypt = require("bcryptjs");

    return bcrypt.compare(enteredPassword, this.password);

};

module.exports = mongoose.model("User", userSchema);