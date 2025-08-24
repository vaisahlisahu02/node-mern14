const express = require("express")
const router = express.Router()
const userController = require("../controller/user.controller")


router.get("/register", userController.registerViewController)

router.post("/register",userController.registerUserController)

module.exports = router;