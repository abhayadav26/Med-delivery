import mongoose from 'mongoose';

export const connectDB = async () => {
    await mongoose.connect('mongodb+srv://abhayadav2612_db_user:abha_8400@cluster0.ardr6aj.mongodb.net/Med-Del').then(() => console.log("DB connected"));
}