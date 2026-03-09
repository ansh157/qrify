const User = require("../models/User");
const jwt = require("jsonwebtoken");

exports.signup = async (req,res)=>{
  const {name,email,password} = req.body;

  const user = await User.create({name,email,password});

  res.json(user);
}

exports.login = async (req,res)=>{
  const {email,password} = req.body;

  const user = await User.findOne({email});

  if(!user) return res.status(400).json({msg:"Invalid credentials"});

  const isMatch = await user.comparePassword(password);

  if(!isMatch) return res.status(400).json({msg:"Invalid credentials"});

  const token = jwt.sign({id:user._id},process.env.JWT_SECRET);

  res.json({token,user});
}