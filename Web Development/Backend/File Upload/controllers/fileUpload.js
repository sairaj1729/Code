const File=require('../models/File');
const cloudinary=require('cloudinary').v2;

// localfile upload handler function
exports.localFileUpload=async (req,res) => {
    try {
        // fetch file 
        const file=req.files.file;
        console.log('file: ', file );
        
        // create path where file need to be stored on server
        let path= __dirname + '/files/' + Date.now() +`.${file.name.split('.')[1]}`;
        console.log('path: ', path );

        // move file to that path using mv function
        file.mv(path , (err)=>{
            console.log(err);
        });

        // response
        res.json({
            success:true,
            message:"Local file uploaded successfully"
        })
    } catch (error) {
        console.log(error);
        res.json({
            success:false,
            message:"erroe while uploading file"
        })
    }
}
// check is file type supported or not 
function isFileTypeSupported(type, supportedTypes) {
    return supportedTypes.includes(type);
}

// upload on cloudinary
async function uploadToCloudinary(file,folder,quality) {
    const options={
        folder,
        resource_type: 'auto'
    }
    if(quality){
        options.quality=quality
    }
    return await cloudinary.uploader.upload(file.tempFilePath,options);
}
// imageUpload handler

exports.imageUpload= async (req,res) => {
    try {
        // fetch data
        const {name,tags,email}=req.body;
        console.log(name , tags, email);
        const file=req.files.imageFile;
        console.log('image:', file);

        // validation
        const supportedTypes=["jpg","jpeg","png"];
        const fileType= file.name.split('.')[1].toLowerCase();
        console.log('filetype:', fileType)

        if(!isFileTypeSupported(fileType,supportedTypes)){
            return res.status(400).json({
                success:false,
                message:"File format is not supported"
            })
        }

        // uploading to cloudinary
        const response=await uploadToCloudinary(file, "DemoFolder");
        console.log(response);

        // make entry in db
        const fileData= await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url
        })

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:"Image successfully Uploaded"
        })

    } catch (error) {
        console.error(error);
        res.status(400).json({
            success:false,
            message:"somthing went wrong while uploading"
        })
    }
}

// videoUpload handler
exports.videoUpload =async (req,res) => {
    try {
        // fetch data
        const {name,tags,email}=req.body;
        console.log(name , tags, email);

        const file=req.files.videoFile;
        console.log('video:', file);

        // validation
        const supportedTypes=["mp4","mov"];
        const fileType= file.name.split('.')[1].toLowerCase();
        console.log('filetype:', fileType)

        if(!isFileTypeSupported(fileType,supportedTypes)){
            return res.status(400).json({
                success:false,
                message:"File format is not supported"
            })
        }

        // uploading to cloudinary
        const response=await uploadToCloudinary(file, "DemoFolder");
        console.log(response);

        // make entry in db
        const fileData= await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url
        })

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:"Video successfully Uploaded"
        })

        
    } catch (error) {
        console.error(error);
        res.status(400).json({
            success:false,
            message:"somthing went wrong while uploading"
        })
    }
}

// reducedImageUpload handler
exports.reducedImageUpload =async (req,res) => {
    try {
        // fetch data
        const {name,tags,email}=req.body;
        console.log(name , tags, email);
        const file=req.files.imageFile;
        console.log('image:', file);

        // validation
        const supportedTypes=["jpg","jpeg","png"];
        const fileType= file.name.split('.')[1].toLowerCase();
        console.log('filetype:', fileType)

        if(!isFileTypeSupported(fileType,supportedTypes)){
            return res.status(400).json({
                success:false,
                message:"File format is not supported"
            })
        }

        // uploading to cloudinary
        const response=await uploadToCloudinary(file, "DemoFolder", 90);
        console.log(response);

        // make entry in db
        const fileData= await File.create({
            name,
            tags,
            email,
            imageUrl:response.secure_url
        })

        res.json({
            success:true,
            imageUrl:response.secure_url,
            message:"Size reduced Image successfully Uploaded"
        })

    } catch (error) {
        console.error(error);
        res.status(400).json({
            success:false,
            message:"somthing went wrong while uploading"
        })
    }
}