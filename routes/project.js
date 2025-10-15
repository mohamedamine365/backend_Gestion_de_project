const express=require("express")
const router=express.Router()
const {create,list,byId,deleteProject,updateProject,preview}=require("../controllers/project")
const multer=require("multer")
let fileNames=[]
const myStorage=multer.diskStorage({
    destination:'./uploads',
    filename:(req,file,redirect)=>{
        f1=Date.now()+"."+file.mimetype.split("/")[1]
        fileNames.push(f1)
        redirect(null,fileNames)
    }
})

const upload=multer({storage:myStorage})
router.post("/createProject",upload.any('files'),(req,res)=>{
    create(req,res,fileNames)
    fileNames=[]
})
router.get("/listProject",list)
router.get("/byId/:id",byId)
router.get("/preview/:id",preview)
router.delete("/deleteProject/:id",deleteProject)
router.put("/updateProject/:id",updateProject)

module.exports=router