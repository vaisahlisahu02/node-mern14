const mongoose = require("mongoose")


const postScehma = new mongoose.Schema({
    media:{
        type:String
    },
    caption:{
        type:String
    }
})

const postModel = mongoose.model("post",postScehma)

module.exports = postModel