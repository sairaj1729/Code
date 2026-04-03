const mongoose=require('mongoose');
const nodemailer=require('nodemailer');
require('dotenv').config();

const fileSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    imageUrl:{
        type:String,
    },
    tags:{
        type:String
    },
    email:{
        type:String
    },
})


// post middleware 

fileSchema.post('save' , async function(doc) {
    try {
        console.log('DoC:', doc )

        // trasporter
        let trasporter= nodemailer.createTransport({
            host:process.env.MAIL_HOST,
            auth:{
                user:process.env.MAIL_USER,
                pass:process.env.MAIL_PASS
            }
        })
        
        // send mail
        let info= await trasporter.sendMail({
            from: "Demo Mail",
            to:doc.email,
            subject:"New file uploaded on cloudinary",
            html:`<h2>Hello!!</h2> <p>File Uploaded View here:<a href=${doc.imageUrl}>image</a></p>`
        }) 

        console.log("Info" ,info);
    } catch (error) {
        console.log(error)
    }
})


const File=mongoose.model("File", fileSchema);
module.exports=File;