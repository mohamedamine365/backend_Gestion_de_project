const express=require("express")
const app=express()
const cors=require("cors")
require("./config/connect")
app.use(express.json())
app.use(cors())
require("dotenv").config();

const BoardRoute = require('./routes/board');
const clientRoute = require('./routes/client');
const userRoute = require('./routes/user');
const projectRoute = require('./routes/project');
const {createAdminAcc}=require("./controllers/user")
app.use('/board', BoardRoute);
app.use('/client', clientRoute);
app.use('/user', userRoute);
app.use('/project', projectRoute);
app.use("/files",express.static('./uploads'))
app.listen(3001,()=>{
    console.log("server work"),
    createAdminAcc()

})