const express = require('express');
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const router = express.Router();
var jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const user = require('../models/User');
var fetchuser = require('../middleware/fetchuser');


const JWT_SECRET = process.env.JWT_SECRET
// ROUTE 1
router.post('/createuser', [
    body('email').isEmail(),
    body('name').isLength({ min: 3 }),
    body('password').isLength({ min: 5 }),

], async (req, res) => {
    console.log(req.body);

    try {
        let user = await User.findOne({ email: req.body.email });

        if (user) {
            return res.status(400).json({
                error: "Sorry user with this email already exists"
            });
        }
        const salt =  await bcrypt.genSalt(10);
        const secpass =  await bcrypt.hash(req.body.password,salt);
        console.log("Before creating user");
    

        user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password:secpass
        });
        console.log("User created:", user.id);

        const data ={
            user:{
                id:user.id
            }
        }
        const jwtdata = jwt.sign(data,JWT_SECRET) 
        // res.json("Token");
        success = true
        res.json(success,jwtdata);
        console.log("jwttoken",jwtdata);
        console.log("Created JWT...");

        // console.log("JWT Token:", jwtdata);

       

    } catch (error) {
        console.log(error);
        res.status(500).send("Internal Server Error");
    }
});



// ROUTE 2 endpointfor_login "/api/auth/login"
router.post('/login', [
    body('email', "Enter a valid email").isEmail(),
    body('password', "Password cannot be blank").exists(),
], async (req, res) => {
    let success = false

    try {
        let user = await User.findOne({ email: req.body.email });
        console.log("Email entered:", req.body.email);
        console.log("User found:", user);

        if (!user) {
            success=false
            return res.status(400).json({
                success,
                error: "Enter valid credentials"
            });
        }

        const passwordcompare = await bcrypt.compare(
            req.body.password,
            user.password
        );
        console.log("Entered password:", req.body.password);
        console.log("Stored password:", user.password);
        console.log("Password match:", passwordcompare);

        if (!passwordcompare) {
            success=false
            return res.status(400).json({
                success,
                error: "Enter valid credentials"
            });
        }

        const payload = {
            user: {
                id: user.id
            }
        };

        const jwtdata = jwt.sign(payload, JWT_SECRET);
        success = true
        res.json({success,jwtdata });

    } catch (error) {
        console.log(error);
        res.status(500).send("Internal Server Error");
    }
});
//Route 3 get user data /api/auth/getuser loginrequired
router.post('/getuser',fetchuser, async (req, res) => {
    try {
        const userId = req.user.id;

        const user = await User.findById(userId).select("-password");

        res.json(user);

    } catch (error) {
        console.log(error);
        res.status(500).send("Internal Server Error");
    }
});
module.exports = router;