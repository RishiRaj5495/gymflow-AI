// TODO: Implement authentication handlers.
const mongoose = require("mongoose");
const Gym = require("../models/Gym");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (user) => {

    return jwt.sign(
        {
            userId: user._id,
            gymId: user.gymId,
            role: user.role
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d"
        }
    );

};

// OWNER REGISTRATION
exports.registerOwner = async (req, res) => {

    const {
        gymName,
        gymEmail,
        phone,
        address,
        ownerName,
        ownerEmail,
        password
    } = req.body;

    if (
        !gymName || !gymEmail || !phone ||
        !ownerName || !ownerEmail || !password
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide all required fields"
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: "Password must contain at least 8 characters"
        });
    }

    const session = await mongoose.startSession();

    try {

        let createdUser;

        await session.withTransaction(async () => {

            const [gym] = await Gym.create([{
                name: gymName,
                email: gymEmail,
                phone,
                address
            }], { session });

            const [user] = await User.create([{
                name: ownerName,
                email: ownerEmail,
                password,
                gymId: gym._id,
                role: "owner"
            }], { session });

            gym.ownerId = user._id;

            await gym.save({ session });

            createdUser = user;

        });

        const token = generateToken(createdUser);

        return res.status(201).json({
            success: true,
            message: "Gym owner registered successfully",
            token,
            data: {
                userId: createdUser._id,
                name: createdUser.name,
                email: createdUser.email,
                role: createdUser.role,
                gymId: createdUser.gymId
            }
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Owner email already registered"
            });
        }

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Owner registration failed"
        });

    } finally {

        await session.endSession();

    }

};


// OWNER LOGIN
exports.loginOwner = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Email and password are required"
            });
        }

        const user = await User.findOne({
            email: email.toLowerCase().trim()
        }).select("+password");

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        const token = generateToken(user);

        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            data: {
                userId: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                gymId: user.gymId
            }
        });

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Login failed"
        });

    }

};