const express = require("express")
const router = express.Router()
const postController = require("../controller/post.controller")

router.get("/create",postController.createPostView)


module.exports = router