const booking = require('../models/BookingModel');



const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);



exports.addbookingcontroller=async(req,res)=>{
  console.log("inside addbookingcontroller");
     const{phone,location,date,duration,price}=req.body
   


     try {

const newbooking= new booking({  phone,location,date,duration,price})
await newbooking.save()
res.status(200).json(newbooking)
  res.status(201).json({
      message: "Booking added successfully",
      data: newbooking
    });

     } catch (error) {
        res.status(500).json(error)
     }
     


}





// GET ALL BOOKINGS
exports.getAllBookingsController = async (req, res) => {
  try {
    const bookings = await booking.find().sort({ bookingDate: -1 })

    res.status(200).json(bookings)
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch bookings",
      error
    })
  }
}

exports.deleteBookingController = async (req, res) => {
  try {
    const { id } = req.params

    const deletedBooking = await booking.findByIdAndDelete(id)

    if (!deletedBooking) {
      return res.status(404).json("Booking not found")
    }

    res.status(200).json("Booking deleted successfully")
  } catch (error) {
    res.status(500).json(error)
  }
}


exports.makePaymentController = async (req, res) => {
  try {
    console.log("🔥 PAYMENT CONTROLLER HIT");
    console.log("PARAMS 👉", req.params);

    const { id } = req.params;

    const bookingData = await booking.findById(id);
    if (!bookingData) {
      return res.status(404).json("Booking not found");
    }

    const amount = Number(bookingData.price);
    if (!amount || isNaN(amount)) {
      return res.status(400).json("Invalid booking price");
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",

      success_url: "http://localhost:5173/payment-success",
      cancel_url: "http://localhost:5173/payment-failed",

      line_items: [
        {
          price_data: {
            currency: "inr",
            product_data: {
              name: "Workspace Booking",
              metadata: {
                bookingId: bookingData._id.toString()
              }
            },
            unit_amount: amount * 100
          },
          quantity: 1
        }
      ]
    });

    return res.status(200).json({ url: session.url });

  } catch (error) {
    console.error("❌ STRIPE ERROR:", error);
    return res.status(500).json(error.message);
  }
};





exports.getLoggedUserBookingController = async (req, res) => {
  try {
    const userEmail = req.payload.userEmail   // from JWT

    const userBooking = await booking
      .findOne({ email: userEmail })
      .sort({ createdAt: -1 })

    if (!userBooking) {
      return res.status(404).json("No booking found")
    }

    res.status(200).json(userBooking)
  } catch (error) {
    res.status(500).json(error)
  }
}

