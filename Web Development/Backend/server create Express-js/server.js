

// initiate the server
const express=require('express');
const app=express();

// used to parse req.Body in express -> PUT or POST
const bodyParser=require('body-parser');
// specifically parsing JSON data & add it to the request.Body object
app.use(bodyParser.json());

// activate the server
app.listen(3000,()=>{
    console.log("server started at port: 3000");
})


// Routes
app.get('/',(request, responce)=>{
    responce.send("hello ji");
})

app.post('/api/cars', (request,response)=>{
    const {name,brand}=request.body;
    console.log(name);
    console.log(brand);
    response.send("car submitted successfully");
})

// mongoose

const mongoose=require('mongoose');

mongoose.connect('mongodb://localhost:27017/myDataBase',{
    // useNewUrlParser:true,
    // useUnifiedTopology:true
}).then(()=>{
    console.log("connected with db succesfully");
})
.catch((error)=>{
    console.log("Error while connecting with db ");

})

