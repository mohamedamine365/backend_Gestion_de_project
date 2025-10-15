const express=require("express")
const router=express.Router()
const {createUserAcc,listUser,deletee,signIn,update,byId}=require("../controllers/user")
const multer=require("multer")
let fileName=''
const myStorage=multer.diskStorage({
    destination:"./uploads",
    filename:(req,file,redirect)=>{
        fileName=Date.now()+"."+file.mimetype.split("/")[1];
        redirect(null,fileName)
    }
})

let upload=multer({storage:myStorage})


router.post("/createUserAccount",upload.single('image'),(req,res)=>{
 createUserAcc(req,res,fileName);
 fileName='';
})
router.post("/signIn",signIn)
router.get("/list",listUser)
router.get("/byId/:id",byId)
router.delete("/deleteUser/:id",deletee)
router.put("/update/:id",upload.single('image'),(res,req)=>{
update(req,res,fileName)
fileName=""
})

module.exports=router   