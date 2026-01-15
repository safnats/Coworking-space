const multer=require("multer")


const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./uploads')
    },
    filename:(req,file,cb)=>{
        cb(null,`Image-${Date.now()}-${file.originalname}`)
    }
})


const fileFilter=(req,file,cb)=>{
    if(file.mimetype=='image/png' ||file.mimetype=='image/jpeg'||file.mimetype=='image/jpg' ){
 cb(null,true)
    }
    else{
        return cb(new Error("accept only png ,jpg or jpeg files"),false)
    }
       
}


const multerConfig=multer({storage,fileFilter})
module.exports=multerConfig