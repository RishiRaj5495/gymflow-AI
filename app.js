// TODO: Configure and start the Express server.
require("dotenv").config();

 const dns = require("dns");
    dns.setServers(["1.1.1.1", "8.8.8.8"]);

const express = require("express");
const connectDB = require("./config/db.js");
const memberRoutes = require("./routes/memberRoutes");
const Gym = require("./models/Gym");
const app = express();
const authRoutes = require("./routes/authRoutes");

app.use(express.json());
app.use("/api/members", memberRoutes);
app.use("/api/auth", authRoutes);

app.post("/api/gyms", async (req, res) => {
    try {
        const gym = await Gym.create(req.body);

        res.status(201).json({
            success: true,
            message: "Gym registered successfully",
            data: gym
        });

    } catch (error) {
        res.status(400).json({
            success: false,
            message: error.message
        });
    }
});


const startServer = async () => {
  await connectDB();

  app.listen(process.env.PORT, () => {
    console.log(`Server running on port ${process.env.PORT}`);
  });
};

startServer();