import mongoose from 'mongoose'

const dbconnect = async() => {
    try {
        const connect =await mongoose.connect(process.env.MONGO_URL)
        console.log(`db connected ${connect.connection.host}`);
        
    } catch (error) {
        console.log(`something error ${error}`);
        
    }
}
export default dbconnect