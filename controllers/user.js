const User=require("../models/user")
const bcrypt=require("bcryptjs")
const jwt=require("jsonwebtoken")

const createAdminAcc=async()=>{
    
try{
let existAdmin=await User.find({role:"Admin"})
if(existAdmin.length==0){
    let data={
        fullName:"AdminAdmin",
        email:process.env.email,
        password:process.env.Pass,
        image:"Admin.jpg",
        tel:process.env.Tel,
        date:new Date(),
        role:"Admin"
    }
    let inst=new User(data) 
    inst.password=bcrypt.hashSync(data.password,10)
    await inst.save()
    console.log("admin is created ....")
   
}
 else{
        console.log("admin exist")
    }
}
catch(err){
   console.log(err)
}
}
const createUserAcc=async(req,res,fileName)=>{
try{
let {fullName,email,password,tel,tags}=req.body
tags=JSON.parse(tags)
let inst=new User({fullName,email,tel,tags,password})
inst.password=bcrypt.hashSync(password,10)
inst.date=new Date()
inst.image=fileName
inst.role='user'
let result= await inst.save()
res.send(result)
}
catch(err){
console.log(err)
res.send(err)
}

}
const listUser=async(req,res)=>{
try{
let listClient= await User.find({role:'user'},{password:0})
res.send(listClient)
}
catch(err){
    res.send(err)

}
}
const byId=async(req,res)=>{
    try{
        let user= await User.findById({ _id: req.params.id }, { password: 0 });
         res.send(user)
    }
    catch(err){
        res.sen(err)
    }

}
const signIn=async(req,res)=>{
try{
let {email,password}=req.body
let user=await User.findOne({email})
if(!user){
    return res.send("email or pass invalid")
}
let validpass=bcrypt.compareSync(password,user.password)
if(!validpass){
    return res.send("email or pass invalid")
}
let payload={
    _id:user._id,
    fullName:user.fullName,
    email:user.email,
    image:user.image,
    tel:user.tel,
    role:user.role,
    tags:user.tags,
    date:user.date
}
let token=jwt.sign(payload,process.env.SECRET_KEY)
res.send({myToken:token})
}
catch(err){
res.send(err)

}
}
const deletee=async(req,res)=>{
try{
let deleteUser= await User.findByIdAndDelete({_id:req.params.id})
res.send(deleteUser)
}
catch(err){
res.send(err)
}
}
const update=async(req,res,fileName)=>{
try{
    let data=req.body
    tags=JSON.parse(tags)
    if(data.image>0){
     data.image=fileName
    }
    if(data.password){
    data.password=bcrypt.hashSync(data.password)    
    }
let updateUser= await User.findByIdAndUpdate({_id:req.params.id},data)
res.send(updateUser)
}
catch(err){
res.send(err)
}
}
module.exports={createAdminAcc,createUserAcc,listUser,deletee,signIn,update,byId}



// router.post("/createAdminAcount",createAdminAcc)
// router.post("/createUserAccount",createUserAcc)
// router.post("/signIn",signIn)
// router.get("/list",listClient)
// router.get("/byId/:id",byId)
// router.delete("/deleteUser/:id",deletee)
// router.put("/update/:id",update)