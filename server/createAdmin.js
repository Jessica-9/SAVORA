const mongoose=require('mongoose');
const Admin=require('./models/admin');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URL)
    .then(async()=>{
        console.log("Database connected");
        const email=process.env.ADMIN_EMAIL;
        const password=process.env.ADMIN_PASSWORD;
        const existingAdmin= await Admin.findOne({email});
        if(existingAdmin){
            console.log("Admin already exists");
            await mongoose.disconnect();
            return
        }
        const admin = new Admin({
            email,
            password
        });
        await admin.save();
        console.log("Admin created successfully");
        await mongoose.disconnect();
    })
    .catch(async(err)=>{
        console.log(err.message);
        await mongoose.disconnect();
    });
