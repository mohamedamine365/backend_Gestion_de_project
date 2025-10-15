const Client=require("../models/client")


const create=(req,res,fileName)=>{
let data=req.body
let inst= new Client(data)
inst.image=fileName
inst.date=new Date()
inst.save()
.then(
    (result)=>{
      res.send(result)
    }

)
.catch(
    (err)=>{
        res.send(err)
    }
)

}
const list=(req,res)=>{
Client.find()
.then(
    (result)=>{
      res.send(result)
    }

)
.catch(
    (err)=>{
        res.send(err)
    }
)

}
const byId=(req,res)=>{
Client.findById({id:req.params.id})
.then(
    (result)=>{
      res.send(result)
    }

)
.catch(
    (err)=>{
        res.send(err)
    }
)
}
const deleteClient=(req,res)=>{
Client.findByIdAndDelete({id:req.params.id})
.then(
    (result)=>{
      res.send(result)
    }

)
.catch(
    (err)=>{
        res.send(err)
    }
)
}
const updateClient=(req,res,fileName)=>{
let data=req.body
let idData=req.params.id
if(fileName.length>0){
data.image=fileName

}
Client.findByIdAndUpdate({id:idData,data})
.then(
    (result)=>{
      res.send(result)
    }

)
.catch(
    (err)=>{
        res.send(err)
    }
)
}


module.exports={create,list,byId,deleteClient,updateClient}









// router.post("/createClient",create)
// router.get("/listClient",list)
// router.get("/byId/:id",byId)
// router.delete("/deleteClient",deleteClient)
// router.put("/updtClient",updateClient)