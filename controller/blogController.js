const Blog = require('../model/blogModel');
//const User = require('../model/userModel.js');
//const mongoose = require('mongoose');

//create a new blog post
const createBlog = async (req, res) => {
  try {
    const { title, content, author, images, category } = req.body;
    const userId = req.user._id;

    //check required fields
    if (!title || !content) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    //create new blog post
    const newBlog = new Blog({
      title,
      content,
      author: userId,
      images,
      category
    });

    await newBlog.save();
    const populatedBlog = await newBlog.populate('author', 'name email');
    res.status(201).json(populatedBlog);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};  // <-- this was missing

//get all blog posts
const getAllBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find().populate("author", "-password");
    res.status(200).json({ blogs });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};
//get a single blog post by id
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id).populate("author", "-password");
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    res.status(200).json({ blog });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};
//update a blog post by id
const updateBlogById = async (req, res) => {
  try {
    const blogId = req.params.id;
    const { title, content, images, category } = req.body;

    const blog = await Blog.findByIdAndUpdate(blogId).populate("author", "-password");
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }
    //check if the user is the author of the blog post
    if (blog.author.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You are not authorized to update this blog post" });
    }
    //update the blog post
    blog.title = title 
    blog.content = content ;
    blog.images = images ;
    blog.category = category ;
    await blog.save();
    res.status(200).json({message: "Blog updated successfully",blog  });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};
//delete a blog post by id
const deleteBlogById = async (req, res) => {
  try {
    const blogId = req.params.id; 
    const blog = await Blog.findByIdAndDelete(blogId);
    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({ message: "Blog deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
};

module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlogById,
  deleteBlogById
};