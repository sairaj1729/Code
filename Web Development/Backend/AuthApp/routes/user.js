const express = require('express');
const router = express.Router();

// Import the controller
const { signup,login } = require('../controllers/Auth');
const {auth, isAdmin , isStudent}= require('../middlewares/auth')

// Define the route
router.post('/signup', signup);
router.post('/login', login);

// protected routes

router.get('/test' , auth , (req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected route for TEST"
    })
})
router.get('/student' , auth,isStudent , (req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected route for students"
    })
})

router.get('/admin' , auth,isAdmin , (req,res)=>{
    res.json({
        success:true,
        message:"Welcome to the protected route for Admin"
    })
})

module.exports = router;
