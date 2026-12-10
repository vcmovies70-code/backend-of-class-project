const Product = require('../model/productModel');

const createProduct = async (req, res) => {
  try {
    const { title, description, images, category, price } = req.body;
    const userId = req.user._id;

    //check required fields
    if (!title || !description || !price) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    //create new product
    const newProduct = new Product({
      title,
      description,
      author: userId,
      images,
      category,
      price
    });

    await newProduct.save();
    const populatedProduct = await newProduct.populate('author', 'name email');
    res.status(201).json(populatedProduct);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "server error" });
  }
}

module.exports = { createProduct };