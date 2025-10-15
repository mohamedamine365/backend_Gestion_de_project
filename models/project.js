const mongoose=require("mongoose")
const Project=mongoose.model("Project",{
     name:{
        type:String
    },
     description:{
        type:String
    },
     statut:{
        type:String
    },
    startDate:{
        type:String
    },
    endDate:{
        type:String
    },
    files:{
        type:Array,
        default:[]
    },
    client:{
        type:mongoose.Types.ObjectId,
        ref:"Client"
    },
    budget:{
        type:String
    },
    date:{
        type:Date
    },
    team:{
        type:[{type:mongoose.Types.ObjectId,ref:"User"}]
    }


})
module.exports=Project