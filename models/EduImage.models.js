const mongoose=require("mongoose")
const Scheem=mongoose.Schema
const bcrypt=require("bcryptjs")


const EduImageScheem=new Scheem({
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
    image:{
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

 
const EduImage=mongoose.model("EduImage",EduImageScheem)
module.exports=EduImage