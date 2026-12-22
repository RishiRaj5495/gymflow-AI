// TODO: Implement member handlers.
const Member = require("../models/Member");

// Register new member
const registerMember = async (req, res) => {
    try {

        // Get member details from frontend
        const { name, email, phone, gender, dateOfBirth } = req.body;

        // Get gymId from verified JWT
        const gymId = req.user.gymId;

        // Basic validation
        if (!name || !phone) {
            return res.status(400).json({
                success: false,
                message: "Name and phone are required"
            });
        }

        // Create new member
        const member = await Member.create({
            gymId,
            name,
            email,
            phone,
            gender,
            dateOfBirth
        });

        // Send response
        return res.status(201).json({
            success: true,
            message: "Member registered successfully",
            member
        });

    } catch (error) {

        // Handle duplicate phone number
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Phone number already exists in this gym"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = {
    registerMember
};