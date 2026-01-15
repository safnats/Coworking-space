const mongoose=require('mongoose')
 const bookingschema= new mongoose.Schema({


    phone:{
        type:Number,
        required:true
    },
    location:{
        type:String,
      default:true
    },
    date:{
        type:Date,
        default:Date.now
    },
    duration:{
        type:String,
        default:true
    },
    price: {
  type: Number,
  required: true
}

 })
 const booking=mongoose.model("booking",bookingschema)
 module.exports=booking