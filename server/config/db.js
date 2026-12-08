// const mongoose=require('mongoose');
// require('dotenv').config();

// const db = async()=>{
//     try{
//         await mongoose.connect(process.env.MONGO_URL);
//         console.log("Database connected successfully");
//     }
//     catch(err){
//         console.log("Database connection failed",err.message);
//         throw err;
//     }
// };


const mongoose = require('mongoose');
require('dotenv').config();

const db = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    await mongoose.connect(process.env.MONGO_URL);
    console.log("Database connected successfully");
};

module.exports = db;

