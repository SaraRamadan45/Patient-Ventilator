const mongoose=require("mongoose")
const Scheem=mongoose.Schema
const bcrypt=require("bcryptjs")
const PatientSchema=new Scheem({
    firstName:{
        type:String,
        require:true,
        trim:true
    },
    LastName:{
        type:String,
        require:true,
        trim:true
    },
   
    email:{
        type:String,
        // require:true,
        trim:true,
        unique:true,
    },
   image :{
    type:String,
    // require:true,
    trim:true,
   },
   data :{
    type:String,
    require:true,
    trim:true,
    },
    owner :{
        type:mongoose.Types.ObjectId,
        ref:"Doctor",
        require:true,
    }
})

 
const Patient=mongoose.model("Patient",PatientSchema)
module.exports=Patient

 