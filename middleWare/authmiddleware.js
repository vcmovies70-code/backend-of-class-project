const jwt = require('jsonwebtoken');
const User = require('../model/userModel');

//Middleware to authenticate user using JWT token
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Not authorized, no token' });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = await User.findById(decoded.id).select('-password');
    //req.user = decoded; 
    if (!req.user) {
      return res.status(401).json({ message: 'unauthorized. user not found' });
    }
    req.user = req.user;
    

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

module.exports = { protect };