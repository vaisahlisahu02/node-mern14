const userModel = require("../model/user.model")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

module.exports.registerViewController = (req,res)=>{
    res.render("register")
}

module.exports.registerUserController = async(req,res)=>{
    // Basic input validation
    try {
        console.log(req.body)
        const { username, password } = req.body || {}
        if(!username || !password) return res.status(400).json({ message: "username and password are required" })

        // prevent duplicate usernames
        const existing = await userModel.findOne({ username })
        if(existing) return res.status(409).json({ message: "Username already exists" })

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await userModel.create({
            username,
            password: hashedPassword
        })

        const secret = process.env.JWT_SECRET || "nodebackup"
        const token = jwt.sign({
            id: user._id,
            username: user.username
        }, secret, { expiresIn: '1d' })

        return res.json({
            message: "User registered successfully",
            token,
            user
        })
    } catch (error) {
        console.error("registerUserController error:", error)
        return res.status(500).send("Error while registering user")
    }
}
