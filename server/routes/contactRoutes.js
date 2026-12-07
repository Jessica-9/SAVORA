const router=require('express').Router();
const methods=require('../controllers/contactController');
const {protectAdmin}=require('../middleware/authMiddleware');


router.get('/',protectAdmin,methods.getContact);
router.delete('/:id',protectAdmin,methods.deleteContact);
router.post('/add',methods.addContact);

module.exports=router;