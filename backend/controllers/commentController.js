const Comment = require("../models/Comment");


// Add Comment

const addComment = async(req,res)=>{

    try{

        const comment = await Comment.create({

            videoId:req.body.videoId,

            username:req.body.username,

            text:req.body.text

        });

        res.status(201).json(comment);

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }

};



// Get Comments

const getComments = async(req,res)=>{

    try{

        const comments = await Comment.find({

            videoId:req.params.videoId

        }).sort({

            createdAt:-1

        });

        res.json(comments);

    }

    catch(err){

        res.status(500).json({

            message:err.message

        });

    }

};

module.exports={

    addComment,

    getComments

};