const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    password: String,
    imageUrl: String
}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);