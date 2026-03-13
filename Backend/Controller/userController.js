const User = require('../Models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.signupUser = async (req, res) => {
  const {name, email, company, gstin, password, role} = req.body;
  if(!name || !email || !company || !gstin || !password){
    return res.status(400).json({message: "All fields are required"});
  }
  try {
    const user = new User({name, email, company, gstin, password, role});
    await user.save();
    res.status(201).json({message: "User created successfully", user: user});
  } catch (err) {
    console.error(err);
    res.status(500).json({message: err.message});
  }
};

exports.loginUser = async (req, res) => {
  try {
    const {email, password} = req.body;
    if(email == "" || password == ""){
      return res.status(400).json({message: "All field is required"});
    }
    const user = await User.findOne({email});
    if(!user){
      return res.status(404).json({message: "User not found"});
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if(!isPasswordValid){
      return res.status(401).json({message: "Invalid password"});
    }
    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET || "abcdefgh", {expiresIn: '1h'});
    res.status(200).json({message: "User logged in successfully", user: user, token: token});
  } catch (err) {
    console.error(err);
    res.status(500).json({message: err.message});
  }
}

exports.logoutUser = async (req, res) => {
  try {
    res.status(200).json({message: "User logged out successfully"});
  } catch (err) {
    console.error(err);
    res.status(500).json({message: "Internal server error"});
  }
}