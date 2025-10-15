const express=require("express")
const router=express.Router()
const {create,list,byId,deleteClient,updateClient}=require("../controllers/client")

const multer=require("multer")
let fileName=""
const myStorage=multer.diskStorage({
    destination:"./uploads",
    filename:(req,file,redirect)=>{
        fileName=Date.now()+"."+file.mimetype.split("/")[1]
        redirect(null,fileName)
    }
})

let upload=multer({storage:myStorage})

router.post("/createClient",upload.single('image'),(req,res)=>{
 create(req,res,fileName)
 fileName=""
})
router.get("/listClient",list)
router.get("/byId/:id",byId)
router.delete("/deleteClient",deleteClient)
router.put("/updtClient",upload.single('image'),(req,res)=>{
 updateClient(req,res,fileName)
 fileName=""
})

module.exports=router