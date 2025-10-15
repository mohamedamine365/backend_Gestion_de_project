const Board=require("../models/Board")

const createBoard=(id)=>{

let board=new Board()
board.project=id
board.date=new Date()
.then(
    (result)=>{
      console.log("board created")
    }

)
.catch(
    (err)=>{
        res.send("board not created")
    }
)

}


const deleteee=(req,res)=>{
Board.findByIdAndDelete({id:req.params.id})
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
let idData=req.params.id
Board.findOne({project:idData})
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

const update=(req,res)=>{
let data=req.body
let idData=req.params.id
Board.findByIdAndUpdate({id:idData,data})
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

module.exports={deleteee,byId,update,createBoard}











// router.post("/create",create)
// router.delete("/delete/:id",deletee)
// router.get("/byId/:id",byId)
// router.put("/update/:id",update)
