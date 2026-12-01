const mongoose=require('mongoose')


const CONNECTION_STRING=process.env.Connection_string
console.log('Mongo URI:',CONNECTION_STRING);  


mongoose.connect(CONNECTION_STRING).then(res=>{
    console.log("mongoDB atlas connected to server");
    
}).btch(err=>{
    console.log("connection failed");
    console.log(err);
    
    
})