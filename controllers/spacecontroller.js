const jwt=require('../middleware/jwtmiddleware');
const workspace = require('../models/workingspaceModel');




exports.addspaceController=async(req,res)=>{
    console.log("inside addBokkController");
    // console.log(req.body);
    // console.log(req.files);
    
const {title,
       description,
       category,
      imageurl,
        location,
        pricing1,
     pricing2,
     amenities,
      status,
      bought
        }=req.body
const userEmail = req.payload;

  console.log("userEmail from token:", userEmail);

try {
    const existingbook= await workspace.findOne({title,userEmail})
    if(existingbook){
        res.status(409).json("space already Added")
    }else{
        const newspace= new workspace({title,description,category,imageurl,location,pricing1,pricing2,amenities,status,
            bought,userEmail})
            await newspace.save()
            res.status(200).json(newspace)

    }
    
} catch (error) {
    res.status(500).json(error)
}
  
    
}

exports.getallWworkspaceController=async(req,res)=>{
 console.log("inside getallworkspaceController");

const searchkey=req.query.search
 try {
   let query = {}

    
    if (searchkey) {
      query.title = { $regex: searchkey, $options: "i" } // case-insensitive
    }
    const allList=await workspace.find(query).sort({ _id: -1 })
    res.status(200).json(allList)
    
 } catch (error) {
    res.status(500)
    
 }
 
}




exports.getHomeworkspaceController=async(req,res)=>{
    console.log("inside getHoemworkspaceContoller");
    try {
const homeworkspace = await workspace.find().sort({ _id: -1 }).limit(4);

         res.status(200).json(homeworkspace)
        
    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getAworkspaceController=async(req,res)=>{
    console.log("inside getAworkspcaeContoller");
    const {id}=req.params
    try {
const book = await workspace.findOne({_id:id})

         res.status(200).json(book)
        
    } catch (error) {
        res.status(500).json(error)
    }
}
exports.getAllBookingAdminController=async(req,res)=>{
    console.log("inside getAllBookingAdminContoller");

    try {
const booking = await workspace.find()

         res.status(200).json(booking)
        
    } catch (error) {
        res.status(500).json(error)
    }
}
exports.updatebookedworkspaceController = async (req,res)=>{
    console.log("inside bookedworkspaceController");

    const{id}=req.params
    const { status } = req.body  
   try{
        const updatedBooking= await workspace.findByIdAndUpdate({
            _id: id},{status},{new:true})
        res.status(200).json (updatedBooking)
    }
    catch(err){
        res.status(500).json(err)
        
    }
    
}

exports.deletespaceController = async (req, res) => {
  try {
    const { id } = req.params

    const deletedspace= await workspace.findByIdAndDelete(id)

    if (!deletedspace) {
      return res.status(404).json("Booking not found")
    }

    res.status(200).json("Booking deleted successfully")
  } catch (error) {
    res.status(500).json(error)
  }
}

