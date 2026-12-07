const Admin=require('../models/admin');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

exports.loginAdmin=async(req,res)=>{
    try{
        const{email,password}=req.body;
        console.log("Login email",email);
        const allAdmins=await Admin.find().select('email');
        console.log("Admins visible to login:",allAdmins);
        const admin=await Admin.findOne({email});
        if(!admin){
            return res.status(401).json({
                message:"Invalid email and password"
            });
        }
        const isMatch=await bcrypt.compare(password,admin.password);
        if(!isMatch){
            return res.status(401).json({
                message:"Invalid email or password"
            });
        }
        const token = jwt.sign(
            { id: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );
        res.status(200).json({
            message:"Login successful",
            token,
            admin:{
                id:admin._id,
                email:admin.email
            }
        });
    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
};