const mongoose = require("mongoose")

function connectDb(){
    mongoose.connect("mongodb://localhost:27017/mern14-nodebackup")
    .then(()=>{
        console.log("MongoDB Connected Successfully")
    })
    .catch((err)=>{
        console.log("Error",err)
    })
}

module.exports = connectDb;