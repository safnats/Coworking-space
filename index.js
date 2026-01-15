
  require('dotenv').config()

const express=require('express')
const cors=require('cors')
const router = require('./Routes/router')

require('./db/dbconnection')
// server creation 

const BSserver=express()
BSserver.use(cors())

// use default  middleaware

BSserver.use(express.json())
BSserver.use(express.urlencoded({ extended: true })) 


// use router


BSserver.use(router)

const PORT=process.env.PORT || 3000
BSserver.listen(PORT,()=>{
    console.log(`BServer running at port ${PORT}`,);
    
})

BSserver.get('/',(req,res,next)=>{
    res.status(200).send('<h1 style="color:red"> server running at port 3000 and waiting for client request </h1>'
    )

})
 