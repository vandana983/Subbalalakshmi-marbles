const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Contact = require("./models/Contact");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // VERY IMPORTANT

// MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

// Default Route (Fixes Cannot GET /)
app.get("/", (req, res) => {
    res.sendFile(__dirname + "/public/index.html");
});

// Contact API
app.post("/api/contact", async (req, res) => {
    try {
        const { name, phone, message } = req.body;

        const newContact = new Contact({ name, phone, message });
        await newContact.save();

        res.status(201).json({ message: "Saved Successfully" });
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});