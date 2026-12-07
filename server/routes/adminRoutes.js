const router=require('express').Router();
const methods=require('../controllers/adminController');

router.post('/login',methods.loginAdmin);

module.exports=router;