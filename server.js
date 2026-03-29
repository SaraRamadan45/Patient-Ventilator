const express=require("express")
const app=express()
const cors=require("cors")
const port=process.env.PORT || 5000
const routes=require("./routes")
const mongoose=require("mongoose")
const cookieParser=require("cookie-parser")
require("dotenv").config() 


//////////////////////
// password
app.use(express.urlencoded({extended:false}))

///////////////////
app.use(cors({ 
    origin:"http://localhost:3000",
    credentials:true
 }));
/////////////////////
app.set('view engine','ejs')
app.use(express.urlencoded({extended:false}))
// const password=require("../routes/password.router")
app.use("/password",require("./routes/password.router"))
 /////////////////////////
//file upload
 //////////////////////
app.use(express.json())
app.use(cookieParser())
app.use("/api/Patient",express.static("./uploads"))
//To Make pulic Upload Education Image
app.use("/api/eduImage",express.static("./uploadEduImage"))
 
//To Make pulic Upload Education Files and Report
app.use("/api/EduArtical",express.static("./uploadEduArtical"))
 
//To Make pulic Upload Education Videos and Report
app.use("/api/EduVideo",express.static("./uploadVideos"))

app.use("/api",routes)

//////// Connection  database////////////
const url=process.env.DB_CONNECTION_URL
console.log(url)
mongoose.connect(url,{
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(()=>console.log("DataBase Connected!!!!!!!!!!!!!!!!!"))
.catch((error)=>{console.log("Error :" + error.message)})

//////////////////////


///////////////////////////
app.listen(port,()=>{
    console.log(` The Server Is Running On Port :  ${port}`)
})
 