import mongoose from 'mongoose'
export default async function connection(){
    try{
        const db=await mongoose.connect(process.env.DB_URL+process.env.DB_NAME)
        console.log('Dtatabase connected');
        return db
    }
    catch(err){
        console.log('Database connection failed');
        
    }

}