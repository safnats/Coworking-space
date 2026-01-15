const jwt = require("jsonwebtoken");
const users=require('../models/userModel')









exports.registerController=async( req,res)=>{
    console.log("inside registercontroller");

  

    
    
    const {name,email, password}=req.body

    console.log(req.body);
    
    console.log(name,email, password);
    


    try {



        const ExistingUser= await users.findOne({email})
        if(ExistingUser){
            res.status(409).json("user already Exist")
        }else{
            const newUser= new users({username:name,email,password})
            await newUser.save()
            res.status(200).json(newUser)
        }
        
    } catch (err) {
        res.status(400).json(err)

        
    }


    
}


exports.loginController=async( req,res)=>{
console.log("inside logincontroller");

const {email,password}=req.body





try {
    const ExistingUser= await users.findOne({email})
if(ExistingUser){
        if(ExistingUser.password == password){
            //token
  const token = jwt.sign({ userEmail: ExistingUser.email,role:ExistingUser.role },process.env.jwt_password)
       res.status(200).json({user:ExistingUser,token})

        }

    
    else{
        res.status(404).json("invalid email/password")
    }

}
else{
    res.status(401).json("account not exist")
}
}
 catch (err) {
res.status(500).json(err)

}

}

exports.getAllUserscontroller = async (req, res) => {
  try {
const usersdetails = await users.find({ role: "user" })


    res.status(200).json(usersdetails)
  } catch (err) {
    res.status(500).json(err)
  }
}











exports.registerController=async( req,res)=>{
    console.log("inside registercontroller");

  

    
    
    const {name,email, password}=req.body

    console.log(req.body);
    
    console.log(name,email, password);
    


    try {



        const ExistingUser= await users.findOne({email})
        if(ExistingUser){
            res.status(409).json("user already Exist")
        }else{
            const newUser= new users({username:name,email,password})
            await newUser.save()
            res.status(200).json(newUser)
        }
        
    } catch (err) {
        res.status(400).json(err)

        
    }


    
}


exports.loginController=async( req,res)=>{
console.log("inside logincontroller");

const {email,password}=req.body





try {
    const ExistingUser= await users.findOne({email})
if(ExistingUser){
        if(ExistingUser.password == password){
            //token
  const token = jwt.sign({ userEmail: ExistingUser.email },process.env.jwt_password)
       res.status(200).json({ user:ExistingUser,token})

        }

    
    else{
        res.status(404).json("invalid email/password")
    }

}
else{
    res.status(401).json("account not exist")
}
}
 catch (err) {
res.status(500).json(err)

}

}

exports.getAllUserscontroller = async (req, res) => {
  try {
const usersdetails = await users.find({ role: "user" })


    res.status(200).json(usersdetails)
  } catch (err) {
    res.status(500).json(err)
  }
}


exports.updateAdminController = async (req, res) => {
  try {
    console.log("inside updateAdminController")

    const { username, password,role } = req.body
    const adminId = req.userId

    let updateData = { username }

    if (password) {
      updateData.password = password
    }
if (role) {
      updateData.role = role   // ✅ VERY IMPORTANT
    }
    if (req.file) {
      updateData.profile = req.file.filename
    }

    const updatedUser = await users.findByIdAndUpdate(
      adminId,
      updateData,
      { new: true }
    )

    res.status(200).json(updatedUser)

  } catch (error) {
    console.error(error)
    res.status(500).json(error)
  }
}

exports.updateuserController=async(req,res)=>{
    console.log("inside updateuserContoller");
        const { username, password,role } = req.body


     const userId = req.userId

    let updateData = { username }

    if (password) {
      updateData.password = password
    }
if (role) {
      updateData.role = role   // ✅ VERY IMPORTANT
    }
    if (req.file) {
      updateData.profile = req.file.filename
    }

    try {
 const updateduser=await users.findOneAndUpdate( { userId},updateData,{new:true})

    if (!updateduser) {
      return res.status(404).json("User not found")
    }

   

         res.status(200).json(updateduser)
        
    } catch (error) {
        res.status(500).json(error)
    }
}


