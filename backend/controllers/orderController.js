import orderModel from "../models/orderModel.js";
import productModel from "../models/productModel.js";
import userModel from "../models/userModel.js";

// ==========================================
// CREATE ORDER
// ==========================================

export const createOrderController = async (req, res) => {
  try {
    const { products, shippingAddress, paymentMethod = "COD" } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).send({
        success: false,
        message: "Cart is empty",
      });
    }

    if (
      !shippingAddress?.name ||
      !shippingAddress?.phone ||
      !shippingAddress?.address ||
      !shippingAddress?.city ||
      !shippingAddress?.pincode
    ) {
      return res.status(400).send({
        success: false,
        message: "Complete shipping address is required",
      });
    }

    let totalAmount = 0;
    const orderProducts = [];

    // Check products and stock
    for (const item of products) {
      const product = await productModel.findById(item.product);

      if (!product) {
        return res.status(404).send({
          success: false,
          message: `Product not found: ${item.name}`,
        });
      }

      if (product.quantity < item.quantity) {
        return res.status(400).send({
          success: false,
          message: `${product.name} has only ${product.quantity} items available`,
        });
      }

      totalAmount += product.price * item.quantity;

      orderProducts.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: item.quantity,
        photo: product.photo,
      });
    }

    // Create order
    const order = await orderModel.create({
      user: req.user._id,

      products: orderProducts,

      totalAmount,

      shippingAddress,

      paymentMethod,

      paymentStatus: "Pending",

      status: "Pending",
    });

    // Reduce stock
    for (const item of products) {
      await productModel.findByIdAndUpdate(item.product, {
        $inc: {
          quantity: -item.quantity,
        },
      });
    }

    res.status(201).send({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error while creating order",
      error,
    });
  }
};

// ==========================================
// GET MY ORDERS
// ==========================================

export const getMyOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find({
        user: req.user._id,
      })
      .sort({ createdAt: -1 });

    res.status(200).send({
      success: true,
      message: "Orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error while fetching orders",
      error,
    });
  }
};

// ==========================================
// GET SINGLE ORDER
// ==========================================

export const getSingleOrderController = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await orderModel.findById(id);

    if (!order) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }

    // Check logged-in user
    const user = await userModel.findById(req.user._id);

    if (!user) {
      return res.status(401).send({
        success: false,
        message: "User not found",
      });
    }

    // Admin can view any order
    // Normal user can view only their own order
    if (user.role !== 1 && order.user.toString() !== req.user._id.toString()) {
      return res.status(403).send({
        success: false,
        message: "You are not authorized to view this order",
      });
    }

    res.status(200).send({
      success: true,
      order,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error while fetching order",
      error,
    });
  }
};

// ==========================================
// CANCEL ORDER
// ==========================================

export const cancelOrderController = async (req, res) => {
  try {
    const { id } = req.params;

    const order = await orderModel.findById(id);

    if (!order) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).send({
        success: false,
        message: "You are not authorized to cancel this order",
      });
    }

    if (order.status !== "Pending" && order.status !== "Confirmed") {
      return res.status(400).send({
        success: false,
        message: "This order cannot be cancelled now",
      });
    }

    order.status = "Cancelled";

    await order.save();

    // Restore product stock
    for (const item of order.products) {
      await productModel.findByIdAndUpdate(item.product, {
        $inc: {
          quantity: item.quantity,
        },
      });
    }

    res.status(200).send({
      success: true,
      message: "Order cancelled successfully",
      order,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error while cancelling order",
      error,
    });
  }
};

// ==========================================
// ADMIN - GET ALL ORDERS
// ==========================================

export const getAllOrdersController = async (req, res) => {
  try {
    const orders = await orderModel
      .find()
      .populate("user", "name email phone")
      .sort({ createdAt: -1 });

    return res.status(200).send({
      success: true,
      message: "All orders fetched successfully",
      orders,
    });
  } catch (error) {
    console.log("GET ALL ORDERS ERROR:", error);

    return res.status(500).send({
      success: false,
      message: "Error while fetching all orders",
      error: error.message,
    });
  }
};

// ==========================================
// ADMIN - UPDATE ORDER STATUS
// ==========================================

export const updateOrderStatusController = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const allowedStatuses = [
      "Pending",
      "Confirmed",
      "Processing",
      "Ready for Delivery",
      "Out for Delivery",
      "Delivered",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).send({
        success: false,
        message: "Invalid order status",
      });
    }

    const order = await orderModel.findById(id);

    if (!order) {
      return res.status(404).send({
        success: false,
        message: "Order not found",
      });
    }

    order.status = status;

    await order.save();

    res.status(200).send({
      success: true,
      message: "Order status updated successfully",
      order,
    });
  } catch (error) {
    console.log(error);

    res.status(500).send({
      success: false,
      message: "Error while updating order status",
      error,
    });
  }
};
