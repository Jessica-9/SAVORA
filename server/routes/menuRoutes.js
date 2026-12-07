const router=require('express').Router();
const methods=require('../controllers/menuController');
const{ protectAdmin} =require('../middleware/authMiddleware');

router.post('/add',protectAdmin,methods.addMenu);
router.get('/',methods.getMenu);
router.put('/:id',protectAdmin,methods.updateMenu);
router.delete('/:id',protectAdmin,methods.deleteMenu);

module.exports=router;