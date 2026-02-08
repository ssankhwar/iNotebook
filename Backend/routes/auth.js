const express = require('express');
const  router = express.Router();
const User = require('../models/User');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fetchuser = require('../middleware/fetchuser');


const SECRET_TOKEN = 'SHUBHAM_sankhwar';


// CREATE USER

// {
//   "name": "Shubham",
//   "email": "shubham@gmail.com",
//   "password": "test123"
// }

router.post('/createUser', [
    body('name','Name can have atleast 3 characters').isLength({min : 3}),
    body('email', 'Email is not valid').isEmail(),
    body('password', 'Password must have atleast 5 characters').isLength({min: 5})
],
    async (req,res)=>{
    const result = validationResult(req);
    let success = false;
  if (!result.isEmpty()) {
    return res.status(400).json({result : result.array()})}

    try {
        
    const salt = await bcrypt.genSaltSync(10);
    const securePassword = await bcrypt.hashSync(req.body.password, salt);
 let user = await User.findOne({email : req.body.email});
     if (user){
        return res.status(400).json({success,error : "User with given email ID already exists "})
     }
   user = await User.create({
        name : req.body.name,
        password : securePassword,
        email : req.body.email

    })
   
    const authToken = jwt.sign({ id : user.id }, SECRET_TOKEN);
    success = true;
    res.json({success, authToken});

     } catch (err) {
        console.log(err)
        res.status(500).send("Internal Server Error")
    }

})

// LOGIN USER

// {
//   "email": "shubham@gmail.com",
//   "password": "test123"
// }

router.post('/login', [
    body('email', 'Email is not valid').isEmail(),
    body('password', 'Password cannot be empty').exists()
],
    async (req,res)=>{
    let success = false;
    const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.status(400).json({result : result.array()})}

    try {
  const {email, password} = req.body;
 
 let user = await User.findOne({email});
     if (!user){
        return res.status(400).json({success, error : "User with given email ID does not exists "})
     }
   const bcryptCompare = await bcrypt.compare( password, user.password );
   if (!bcryptCompare){
    success = false;
     return res.status(400).json({success ,error : "Password is inccorrect "})
   }

    const authToken = jwt.sign({ id : user.id }, SECRET_TOKEN);
    success = true;
     res.json({success,authToken});

     } catch (err) {
        console.log(err)
        res.status(500).json({success,error:"Internal Server Error"});
    }
})

// GET USER
router.post('/getUser', fetchuser,
    async (req,res)=>{
        try {
            userId = req.user.id;
            const user = await User.findById(userId).select("-password");
            res.json(user);

        } catch (error) {
              console.log(error)
        res.status(500).send("Internal Server Error");
        }
})

module.exports = router;

