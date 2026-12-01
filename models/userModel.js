const mongoose=require('mongoose')

const userschema= new mongoose.Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true

    },
    password:{
        type:String,
        required:function(){
            return this.authProvider !== "google";
        }
    },
    googleId:{
        type:String,
        default:""
    },
    authProvider:{
        type:String,
        enum:["local","google","both"],
        default:"local"
    },
        bio:{
        type:String,
      default:"coworking User"
    },
    role:{
        type:String,
        default:"user"
    },
    profile:{
        type:String,
        default:""
    }
})
 const users=mongoose.model("users",userschema)
 module.exports=users