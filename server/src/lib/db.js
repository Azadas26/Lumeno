import mongoose from 'mongoose'
export const ConnectDb = async () => {
    try {
        const conn = await mongoose.connect('mongodb+srv://lumenoadm_db_user:3FTgXaYF44wNNjik@lumeno.isoslpu.mongodb.net/mobile-shop')
        console.log('DB connected');

    } catch (e) {
        console.log(e);

    }
}
