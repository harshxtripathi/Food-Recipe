const mongoose= require("mongoose")

const connectDb = async () => {
    try {
        await mongoose.connect(process.env.CONNECTION_STRING)
        console.log("connected...")
    } catch (err) {
        console.error("DB error:", err.message)
    }
}
module.exports=connectDb