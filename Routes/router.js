const express=require('express')
const router=express.Router()
 const usercontroller=require('../controllers/usercontroller')
 
 const spacecontroller=require('../controllers/spacecontroller')
 const bookingcontroller=require('../controllers/BookingController')
 const multerConfig=require('../middleware/imagemultermiddlwware')

const jwtMiddleware=require('../middleware/jwtmiddleware')



router.post('/register',usercontroller.registerController )
router.post('/login',usercontroller.loginController )
router.post('/google-auth',usercontroller.googleAuthController )
router.post('/workspace',jwtMiddleware,spacecontroller.addspaceController)
router.get('/get-all',jwtMiddleware,spacecontroller.getallWworkspaceController )
router.get('/get-home',spacecontroller.getHomeworkspaceController)
router.get('/get-a-space/:id',spacecontroller.getAworkspaceController)
router.post('/add-booking',bookingcontroller.addbookingcontroller)
router.put('/updated-booked-status/:id',jwtMiddleware, spacecontroller.updatebookedworkspaceController);

router.get('/get-adminspaces',spacecontroller.getAllBookingAdminController)
router.get('/get-only-users',usercontroller.getAllUserscontroller)

router.get('/get-booked-details',bookingcontroller.getAllBookingsController)
router.delete('/delete-booking/:id',bookingcontroller.deleteBookingController)
router.delete('/delete-space/:id',spacecontroller.deletespaceController)
router.post('/make-payment/:id',jwtMiddleware,bookingcontroller.makePaymentController)
router.put('/admin-update',jwtMiddleware,multerConfig.single('profile') ,usercontroller.updateAdminController);
router.put('/user-update',jwtMiddleware,multerConfig.single('profile') ,usercontroller.updateuserController);
router.get("/profile/booking",jwtMiddleware,bookingcontroller.getLoggedUserBookingController)


module.exports=router