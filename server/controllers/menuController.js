const MenuModel=require('../models/Menu');

exports.addMenu=async(req,res)=>{
    try{
        const menu=await MenuModel.create(req.body);

        res.status(201).json({
            message:"Menu added successfully",
            data:menu
        });
    }
    catch(err){
        res.status(500).json({
        message:err.message})
    }
}

exports.getMenu=async(req,res)=>{
    try{
        const menu=await MenuModel.find({});
        res.status(200).json({
            message:"Menu fetched successfully",
            data:menu
        });
    }
    catch(err){
        res.status(500).json({
            message:err.message
        });
    }
}



exports.updateMenu = async (req, res) => {
    try {
        console.log("ID:", req.params.id);
        console.log("Body:", req.body);

        const menu = await MenuModel.findByIdAndUpdate(
            req.params.id,
            req.body,
            { returnDocument: 'after', runValidators: true }
        );

        if (!menu) {
            return res.status(404).json({
                message: "Menu not found"
            });
        }

        res.status(200).json({
            message: "Menu updated successfully",
            data: menu
        });
    }
    catch (err) {
        res.status(500).json({
            message: err.message
        });
    }
};


exports.deleteMenu=async(req,res)=>{
    try{
        const menu=await MenuModel.findByIdAndDelete( req.params.id );
        if(!menu){
            return res.status(404).json({
                message:"Menu not found"
            });
        }
        res.status(200).json({
            message:"Menu deleted successfully",
            data:menu
        });
    }
    catch(err){
        res.status(500).json({
            message:err.message
        })
    }
}
