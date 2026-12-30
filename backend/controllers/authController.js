import { comparePassword, hashPassword } from "../helpers/userHelper.js";
import userModel from "../models/userModel.js";
import JWT from "jsonwebtoken";
import productModel from "../models/productModel.js";

export const registerController = async (req, res) => {
  try {
    const { name, email, password, address, phone } = req.body;

    if (!name || !email || !password || !address || !phone) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "Already registered. Please login.",
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await userModel.create({
      name,
      email,
      password: hashedPassword,
      address,
      phone,
    });

    return res.status(201).json({
      success: true,
      message: "Successfully registered",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        address: user.address,
        phone: user.phone,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Error in registration",
    });
  }
};

export const loginController = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const match = await comparePassword(password, user.password);

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password",
      });
    }

    const token = JWT.sign(
      { _id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    return res.status(200).json({
      success: true,
      message: "Successfully logged in",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        address: user.address,
        phone: user.phone,
        role: user.role,
      },
      token,
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      success: false,
      message: "Error in login",
    });
  }
};

export const testController = async (req, res) => {
  res.send({
    message: "Protected Route",
  });
};

export const getUsersController = async (req, res) => {
  try {
    const users = await userModel
      .find({})
      .select("-password")
      .sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      users,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while fetching users",
      error,
    });
  }
};

//delete user

export const deleteUsersController = async (req, res) => {
  try {
    await userModel.findByIdAndDelete(req.params.id);

    res.status(200).send({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while deleting user",
      error,
    });
  }
};

export const updateUsersController = async (req, res) => {
  try {
    const { name, email, phone, address, role } = req.body;

    const user = await userModel.findByIdAndUpdate(
      req.params.id,
      {
        name,
        email,
        phone,
        address,
        role,
      },
      { new: true },
    );

    res.status(200).send({
      success: true,
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while updating user",
      error,
    });
  }
};

export const createUserController = async (req, res) => {
  try {
    const { name, email, password, address, phone, role } = req.body;
    if (!name || !email || !password || !address || !phone) {
      return res.status(400).send({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if email already exists
    const existingUser = await userModel.findOne({ email });

    if (existingUser) {
      return res.status(400).send({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword = await hashPassword(password);

    const user = await userModel.create({
      name,
      email,
      phone,
      address,
      password: hashedPassword,
      role,
    });

    res.status(201).send({
      success: true,
      message: "User created successfully",
      user,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error while creating user",
      error,
    });
  }
};

// GET LOGGED-IN USER WISHLIST

export const getWishlistController = async (req, res) => {
  try {
    const user = await userModel.findById(req.user._id).populate("wishlist");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.error("Get wishlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching wishlist",
    });
  }
};

// ADD PRODUCT TO WISHLIST

export const addWishlistController = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await productModel.findById(productId);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const user = await userModel.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    if (user.wishlist.some((id) => id.toString() === productId)) {
      return res.status(200).json({
        success: true,
        message: "Product already in wishlist",
      });
    }

    user.wishlist.push(productId);
    await user.save();

    return res.status(200).json({
      success: true,
      message: "Product added to wishlist",
    });
  } catch (error) {
    console.error("Add wishlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Error adding product to wishlist",
    });
  }
};

// REMOVE PRODUCT FROM WISHLIST

export const removeWishlistController = async (req, res) => {
  try {
    const { productId } = req.params;

    const user = await userModel.findById(req.user._id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    user.wishlist = user.wishlist.filter((id) => id.toString() !== productId);

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Product removed from wishlist",
    });
  } catch (error) {
    console.error("Remove wishlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Error removing product from wishlist",
    });
  }
};

// ADMIN: VIEW A PARTICULAR CUSTOMER'S WISHLIST

export const getCustomerWishlistController = async (req, res) => {
  try {
    const customer = await userModel
      .findById(req.params.id)
      .select("-password")
      .populate("wishlist");

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer not found",
      });
    }

    return res.status(200).json({
      success: true,
      customer,
      wishlist: customer.wishlist,
    });
  } catch (error) {
    console.error("Customer wishlist error:", error);

    return res.status(500).json({
      success: false,
      message: "Error fetching customer wishlist",
    });
  }
};
