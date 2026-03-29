const mongoose=require("mongoose")
const Scheem=mongoose.Schema
const bcrypt=require("bcryptjs")


const EduVideoScheem=new Scheem({
    title:{
        type:String,
        require:true,
        trim:true
    },
    content:{
        type:String,
        require:true,
        trim:true
    },
    video:{
        type:String,
        require:true,
        trim:true
    },
   data:{
    type:String,
    require:true,
    trim:true
   },
   owner :{
    type:mongoose.Types.ObjectId,
    ref:"Doctor",
    require:true,
  }
   
})
const EduVideo=mongoose.model("EduVideo",EduVideoScheem)
module.exports=EduVideo