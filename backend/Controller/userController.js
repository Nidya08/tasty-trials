const users = require('../Model/userSchema')
const bCrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cloudinary = require("../Config/cloudinary");


// register
exports.register = async (req, res) => {
    console.log("Inside register function");
    const { username, email, password } = req.body

    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            res.status(406).json("User already exist")
        } else {
            const encryptedPassword = await bCrypt.hash(password, 10)
            const newUser = new users({
                username, email, password: encryptedPassword, profilePic: ""
            })
            await newUser.save()
            // res.status(200).json({"Registered Successfully":newUser})
            res.status(200).json({ message: `User ${newUser.username} registered successfully`, username: newUser.username });
        }
    } catch (err) {
        console.error(err);
        res.status(401).json(err)
    }
}

// login
exports.login = async (req, res) => {
    console.log("Inside login function");
    const { email, password } = req.body
    try {
        const existingUser = await users.findOne({ email })
        if (existingUser) {
            let isMatch = await bCrypt.compare(password, existingUser.password)
            if (existingUser.password == password || isMatch) {
                const token = jwt.sign({ userId: existingUser._id }, process.env.jwt_secret)
                res.status(200).json({ user: existingUser, token })
            } else {
                res.status(406).json("Invalid password")
            }
        } else {
            res.status(404).json("Invalid user")
        }
    } catch (err) {
        console.error(err);
        res.status(401).json(err)
    }
}

// getAllUsers
exports.getAllUsers = async (req, res) => {
    console.log("Inside get all users function");
    try {
        const allUsers = await users.find().skip(1)
        res.status(200).json(allUsers)
    } catch (err) {
        console.error(err);
        res.status(401).json(err)
    }
}

// getProfile
exports.getProfile = async (req, res) => {
    console.log("inside get profile function");
    try {
        const userId = req.payload;
        const userData = await users.findById(userId).select("-password")
        if (!userData) {
            return res.status(404).json("User not found")
        }
        res.status(200).json({ userData });
    } catch (err) {
        console.error(err);
        res.status(401).json(err)
    }
}

exports.updateProfile = async (req, res) => {
    console.log("Inside update profile function");
    try {
        const userId = req.payload;
        const { username, phone ,removePhoto} = req.body;
        const profilePic = req.file
        if (!username) {
            res.status(400).json("Data Missing")
        }
        const updatedUser = await users.findByIdAndUpdate(userId, { username, phone }, { new: true })
        if (profilePic) {
            const picUpload = await cloudinary.uploader.upload(profilePic.path, { resource_type: "image" })
            const picURL = picUpload.secure_url
            await users.findByIdAndUpdate(userId, { profilePic: picURL }, { new: true })
        }
        if (removePhoto === "true" || removePhoto === true) {
            updatedUser.profilePic = null;
        }
        await updatedUser.save();
        res.status(200).json({ message: "Profile Updated Successfully", user: updatedUser })
    } catch (err) {
        console.error(err);
        return res.status(500).json(err);
    }
}
