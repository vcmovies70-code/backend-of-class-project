const User = require('../model/userModel.js');
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken");
//register user
const registerUser = async (req, res) => {
 try {
    const {
        name, 
        username,
         email,
          password,
           phoneNumber,
            state,
             country,
              profileImage,
               sex,
                dateOfBirth } = req.body;
 
 //check required fields
 if (!name ||
     !username || 
     !email || 
     !password ||
     !phoneNumber ||
     !state || 
     !country ||
     !sex) {
    return res.status(400).json({ message: "Please fill in all required fields" });
 }
 //check if user already exists
 const existingUser = await User.findOne({ email });
 if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
 }
 //hash password
 const salt = await bcrypt.genSalt(10);
 const hashedPassword = await bcrypt.hash(password, salt);
 //create new user
 const newUser = new User({
    name,
    username,
    email,
    password: hashedPassword,
    phoneNumber,
    state,
    country,
    profileImage,
    sex,
    dateOfBirth
 });
 await newUser.save();
res.status(201).json({ message: "User registered successfully",
     user:{

     id: newUser ,
     name: newUser.name,
     username: newUser.username,
     email: newUser.email,
     password: newUser.password,
     phoneNumber: newUser.phoneNumber,
     state: newUser.state,
     country: newUser.country,
     profileImage: newUser.profileImage,
     sex: newUser.sex,
     dateOfBirth: newUser.dateOfBirth
     
    },      
 });
}
 catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
 }
};
//login user
let loginUser = async (req, res) => {

try {
const { email, password } = req.body;
//check required fields
if (!email || !password) {
    return res.status(400).json({ message: "Please fill in all required fields" });
}
//find user and include password field
const user = await User.findOne({ email }).select("+password");
if (!user) {
    return res.status(400).json({ message: "Invalid credentials" }); 
}
//compare password
const isMatch = await bcrypt.compare(password, user.password);
if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
}
//generate JWT token
const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
res.status(200).json({ message: "user logged in sucessfully", token,
user: {
   id: user._id,
   name: user.name,
   username: user.username,
   email: user.email,
   phoneNumber: user.phoneNumber,
   state: user.state,
   country: user.country,
   profileImage: user.profileImage,
   sex: user.sex,
   dateOfBirth: user.dateOfBirth
},
});
}catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
}
};
//GET ALL USERS
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.status(200).json({ users });   // this line must be there
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
//get user by id
const getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ user });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
//delete user by id
const deleteUserById = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
//update user 
const updateUser = async (req, res) => {
    try {
        const {id} = req.params;
        const { name,
                username,
                email,
                phoneNumber,
                state,
                country, 
                profileImage, 
                sex,
                dateOfBirth } = req.body;

       //check if user exists
        const user = await User.findById(id);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        //update user fields
        user.name = name || user.name;
        user.username = username || user.username;
        user.email = email || user.email;
        user.phoneNumber = phoneNumber || user.phoneNumber;
        user.state = state || user.state;
        user.country = country || user.country;
        user.profileImage = profileImage || user.profileImage;
        user.sex = sex || user.sex;
        user.dateOfBirth = dateOfBirth || user.dateOfBirth;

        await user.save();
        res.status(200).json({ message: "User updated successfully", user:{
            id: user._id,
            name: user.name,
            username: user.username,
            email: user.email,
            phoneNumber: user.phoneNumber,
            state: user.state,
            country: user.country,
            profileImage: user.profileImage,
            sex: user.sex,
            dateOfBirth: user.dateOfBirth
        }
    });


        
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

module.exports = { registerUser, loginUser, getAllUsers, getUserById, deleteUserById, updateUser };
