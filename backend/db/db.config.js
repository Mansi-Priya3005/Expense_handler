const mongoose = require("mongoose")

async function dbConnect() {
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Database Connected.")
    } catch (error) {
        console.error("Database error:", error)
        throw error
    }
}

module.exports = dbConnect
