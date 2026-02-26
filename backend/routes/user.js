const express = require("express")
const router= express.Router();
const {userLogin,userSighUp,getUser}=require("../controller/user")

router.post("/signUp",userSighUp)
router.post("/login",userLogin)
router.get("/user/:id",getUser)  

module.exports=router