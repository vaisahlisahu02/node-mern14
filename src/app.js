const express = require("express")
// const userModel = require("./model/user.model")
const userRoutes = require("./routes/user.router")
const postRoutes = require("./routes/post.router")
const cookieParser = require("cookie-parser");

const app = express()


app.set("view engine", "ejs");
app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))

app.use("/user",userRoutes)
app.use("/post",postRoutes)

module.exports = app;