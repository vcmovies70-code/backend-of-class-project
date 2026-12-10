const express = require('express');
const router = express.Router();
const { createBlog, getAllBlogs,getBlogById, updateBlogById, deleteBlogById } = require('../controller/blogController');
const { protect } = require("../middleWare/authmiddleware");

//Route to create a new blog post
router.post("/create",protect, createBlog);
router.get("/all", getAllBlogs);
router.get("/getblog/:id", getBlogById);
router.put("/updateblog/:id", protect, updateBlogById);
router.delete("/deleteblog/:id", protect, deleteBlogById);

module.exports = router;

