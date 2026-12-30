import productModel from "../models/productModel.js";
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

    //create
    const product = await productModel.create({
      name,
      description,
      category,
      quantity,
      price,
      photo: req.file.filename,
    });

    res.status(201).send({
      success: true,
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while creating product",
      error,
    });
  }
};

export const getProductsController = async (req, res) => {
  try {
    const products = await productModel.find({}).sort({ createdAt: -1 });

    res.status(200).send({
      success: true,
      message: "Products fetched successfully",
      products,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error while fetching products",
      error,
    });
  }
};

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

    product.name = name;
    product.description = description;
    product.price = price;
    product.category = category;
    product.quantity = quantity;

    // Update image only if a new image is uploaded
    if (req.file) {
      product.photo = req.file.filename;
    }

    await product.save();

    res.status(200).send({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while updating product",
      error,
    });
  }
};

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
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while deleting product",
      error,
    });
  }
};

//detailpage
export const getSingleProductController = async (req, res) => {
  try {
    console.log("ID:", req.params.id);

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
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error while getting product",
      error,
    });
  }
};
