const express=require('express');
const router=express.Router();
const userController=require('../controllers/userController');

router.get('/stats',userController.getStats);
router.get('/search/:query',userController.searchUsers);
router.get('/:id',userController.getUserByID);
router.get("/",userController.getUsers);
router.post("/",userController.createUser);
router.put('/:id',userController.updateUser);
router.delete("/:id",userController.deleteUser);

module.exports = router;
