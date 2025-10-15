const mongoose=require("mongoose")
const Client=mongoose.model("Client",{
     fullName:{
        type:String
    },
     email:{
        type:String
    },
     tel:{
        type:String
    },
    image:{
        type:String
    },
     date:{
        type:Date
    },
    address:{
        type:Array
    }


})
module.exports=Client