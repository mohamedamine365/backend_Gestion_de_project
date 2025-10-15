const express=require("express")
const router=express.Router()
const {deleteee,byId,update,createBoard}=require("../controllers/board")

router.get("/create",createBoard)
router.delete("/delete/:id",deleteee)
router.get("/byId/:id",byId)
router.put("/update/:id",update)


module.exports=router