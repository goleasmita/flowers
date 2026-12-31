import productModel from "../models/productModel.js";
import cloudinary from "../config/cloudinary.js";

// Upload image to Cloudinary
const uploadImage = async (file) => {
  const base64Image = `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

  const result = await cloudinary.uploader.upload(base64Image, {
    folder: "flowers-products",
    resource_type: "image",
  });

  return result.secure_url;
};

// CREATE PRODUCT
export const createProductsController = async (req, res) => {
  try {
    const { name, description, price, category, quantity } = req.body;

    if (!name || !description || !price || !category || !quantity) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    if (!req.file) {
      return res.status(400).send({
        success: false,
        message: "Product image is required",
      });
    }

    const imageUrl = await uploadImage(req.file);

    const product = await productModel.create({
      name,
      description,
      category,
      quantity,
      price,
      photo: imageUrl,
    });

    res.status(201).send({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.error("Create product error:", error);

    res.status(500).send({
      success: false,
      message: "Error while creating product",
    });
  }
};

// GET ALL PRODUCTS
export const getProductsController = async (req, res) => {
  try {
    const products = await productModel.find({}).sort({ createdAt: -1 });

    res.status(200).send({
      success: true,
      message: "Products fetched successfully",
      products,
    });
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).send({
      success: false,
      message: "Error while fetching products",
    });
  }
};

// UPDATE PRODUCT
export const updateProductController = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, quantity } = req.body;

    const product = await productModel.findById(id);

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    product.name = name ?? product.name;
    product.description = description ?? product.description;
    product.price = price ?? product.price;
    product.category = category ?? product.category;
    product.quantity = quantity ?? product.quantity;

    // Replace image only when a new image is uploaded
    if (req.file) {
      product.photo = await uploadImage(req.file);
    }

    await product.save();

    res.status(200).send({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.error("Update product error:", error);

    res.status(500).send({
      success: false,
      message: "Error while updating product",
    });
  }
};

// DELETE PRODUCT
export const deleteProductsController = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).send({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.error("Delete product error:", error);

    res.status(500).send({
      success: false,
      message: "Error while deleting product",
    });
  }
};

// GET SINGLE PRODUCT
export const getSingleProductController = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);

    if (!product) {
      return res.status(404).send({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).send({
      success: true,
      product,
    });
  } catch (error) {
    console.error("Get single product error:", error);

    res.status(500).send({
      success: false,
      message: "Error while getting product",
    });
  }
};
