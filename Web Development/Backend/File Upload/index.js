// create app
const express=require('express');

const app=express();
// port
require('dotenv').config();
const PORT=process.env.PORT || 4000;
// middleware
app.use(express.json());
// fileupload middleware
const fileUpload = require('express-fileupload');
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : '/tmp/'
}));


// connect db
const db=require('./config/database');
db.connect();


// connect cloud
const cloudinary=require('./config/cloudinary');
cloudinary.cloudinaryConnect();

// route mouting
const upload=require('./routes/FileUpload');
app.use('/api/v1/upload',upload);
// activate
app.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`)
})
