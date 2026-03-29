const mongoose=require("mongoose")
const Scheem=mongoose.Schema
const bcrypt=require("bcryptjs")
const DoctorScheem=new Scheem({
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
        require:true,
        trim:true,
        unique:true,
    },
    password:{
        type:String,
        require:true,
        trim:true,
        minlength:8
    },
    // role:{
    //     type:String,
    //     enum:["Patient","Doctors"]
    // }
    isAdime :{
        type:Boolean,
        default:false
    },
    tokens : [{
        type:String,
        expires:"2d",
        trim:true
    }],
    image :{
        type:String,
        trim:true
    }
})

DoctorScheem.pre("save",async function (next){
    try{
        if(! this.isModified("password")){
            return next()
        }
        this.password=await bcrypt.hash(this.password,8)
        next()
    }
    catch(error){
        return next(error)
    }
})

const Doctor=mongoose.model("Doctor",DoctorScheem)
module.exports=Doctor