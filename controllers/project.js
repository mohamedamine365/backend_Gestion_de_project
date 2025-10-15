const Project=require("../models/project")
const {createBoard}=require("./board")
const create=async(req,res,fileNames)=>{
try{
    let data=req.body
    let project=new Project(data)
    project.files=fileNames
    project.team=JSON.parse(data.team)
    let saveProject= await project.save()
    createBoard(saveProject._id)
    res.send(saveProject)
}
catch(err){
    res.send(err)
}
}
const list=async(req,res)=>{
  try{  
  let findP= Project.find()
   .populate({
    path:"client",
    model:"Client"
  })
  .populate({
    path:"team",
    model:"User"
  })
  res.send(findP)

  }
  catch(err){
  res.send(err)
  }
}
const byId=(req,res)=>{

}
const preview=(req,res)=>{

}

const deleteProject=(req,res)=>{

}
const updateProject=(req,res)=>{

}

module.exports={create,list,byId,deleteProject,updateProject,preview}
// router.post("/createProject",create)
// router.get("/listClient",list)
// router.get("/byId/:id",byId)
// router.get("/preview/:id")
// router.delete("/deleteClient/:id",deleteClient)
// router.put("/updateClient/:id",updateClient)