import mongoose from "mongoose"


const connectDB =async () => {
 try {
    let connection=await mongoose.connect(process.env.MONGODB_URI)
    console.info("Mongodb connected")
 } catch (error) {
    console.log(" in connection ==>", error)
 }
}

export default connectDB