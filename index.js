 require('dotenv').config()

const express=require('express')
const cors=require('cors')
const router = require('./Routes/router')

require('./db/dbconnection')
// server creation 

const BSserver=express()

const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://127.0.0.1:5173",
    process.env.FRONTEND_URL,
    ...(process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(",").map(o => o.trim()) : [])
].filter(Boolean)

BSserver.use(cors({
    origin: function (origin, callback) {
        if (!origin) return callback(null, true)
        if (allowedOrigins.includes(origin) || origin.endsWith(".vercel.app")) {
            return callback(null, true)
        }
        return callback(new Error("Not allowed by CORS"))
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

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
 