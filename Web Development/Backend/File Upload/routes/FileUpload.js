const express=require('express');
const router= express.Router();

// import controllers
const {imageUpload, videoUpload, reducedImageUpload, localFileUpload}=require('../controllers/fileUpload');

// define routes
router.post('/localFileUpload' ,localFileUpload);
router.post('/imageUpload' ,imageUpload);
router.post('/reducedImageUpload' ,reducedImageUpload);

// export
module.exports=router;