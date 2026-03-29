const mongoose=require("mongoose")
const Scheem=mongoose.Schema
const bcrypt=require("bcryptjs")


const EduArticalScheem=new Scheem({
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
    artical:{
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
const EduArtical=mongoose.model("EduArtical",EduArticalScheem)
module.exports=EduArtical