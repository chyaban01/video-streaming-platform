const mongoose = require("mongoose");

const videoSchema = new mongoose.Schema(
{
    title:{
        type:String,
        required:true
    },

    description:{
        type:String,
        required:true
    },

    category:{
        type:String,
        required:true
    },

    thumbnail:{
        type:String,
        required:true
    },

    videoUrl:{
        type:String,
        required:true
    },

    uploadedBy:{
        type:String,
        default:"Anonymous"
    },

    views:{
        type:Number,
        default:0
    },

    likes:{
        type:Number,
        default:0
    }

},
{
    timestamps:true
}
);

module.exports=mongoose.model("Video",videoSchema);