const mongoose=require('mongoose');
require('dotenv').config();

const db = async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database connected successfully");
    }
    catch(err){
        console.log(err.message);
    }
};

module.exports=db;