const Video=require("../models/Video");
console.log("Video model:", Video);

const uploadVideo=async(req,res)=>{

try{

const {

title,

description,

category

}=req.body;

if(

!req.files ||

!req.files.thumbnail ||

!req.files.video

){

return res.status(400).json({

success:false,

message:"Please upload thumbnail and video"

});

}

const thumbnail=req.files.thumbnail[0].path;

const videoUrl=req.files.video[0].path;

const video=await Video.create({

title,

description,

category,

thumbnail,

videoUrl

});

res.status(201).json({

success:true,

message:"Video Uploaded Successfully",

video

});

}

catch(error){

res.status(500).json({

success:false,

message:error.message

});

}

};

const getVideos=async(req,res)=>{

try{

const videos=await Video.find().sort({

createdAt:-1

});

res.json(videos);

}

catch(error){

res.status(500).json({

message:error.message

});

}

};

module.exports={

uploadVideo,

getVideos

};