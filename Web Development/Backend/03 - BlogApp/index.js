const express = require('express');
const app=express();

require('dotenv').config();
const PORT=process.env.PORT || 3000;

// middleware
app.use(express.json());

// import routes
const blog=require('./routes/blog');
// mount route
app.use('/api/v1',blog);


// default route
app.get('/',(req,res)=>{
    res.send(`<h1>This is Homepage</h1>`);
})

// connect with db
const dbConnect=require('./config/database')
dbConnect();

// start app
app.listen(PORT,()=>{
    console.log("server started at port 3000"); 
})