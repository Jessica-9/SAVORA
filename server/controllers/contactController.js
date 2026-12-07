const ContactModel = require('../models/contact');

exports.addContact=async(req,res)=>{
    try{
        const contact=await ContactModel.create(req.body);

        res.status(201).json({
            message:"Message added successfully",
            data:contact
        });
    }
    catch(err){
        res.status(500).json({
            message:err.message
        })
    }
}

exports.getContact=async(req,res)=>{
  
  try  { const contact=await ContactModel.find({});
    res.status(200).json({
        message:"Message retrieved",
        data:contact
    })}
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
}
exports.deleteContact=async(req,res)=>{
    try{
        const contact=await ContactModel.findByIdAndDelete(req.params.id);
        if(!contact){
            res.status(404).json({
                message:"Contact not found"
            })
        }
         return  res.status(200).json({
            message:"Menu deleted successfully",
            data:contact
        });

    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
}