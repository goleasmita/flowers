import express from "express";

import {
  createOrderController,
  getMyOrdersController,
  getSingleOrderController,
  cancelOrderController,
  getAllOrdersController,
  updateOrderStatusController,
} from "../controllers/orderController.js";

import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router();

// TEST
router.get("/test", (req, res) => {
  console.log("ORDER TEST ROUTE HIT");
  res.send("Order route is working");
});

// USER
router.post("/create", requireSignIn, createOrderController);

router.get("/my-orders", requireSignIn, getMyOrdersController);

// ADMIN
router.get("/admin/all", requireSignIn, isAdmin, getAllOrdersController);

router.put(
  "/admin/status/:id",
  requireSignIn,
  isAdmin,
  updateOrderStatusController,
);

// USER
router.put("/cancel/:id", requireSignIn, cancelOrderController);

// SINGLE ORDER — keep this LAST
router.get("/:id", requireSignIn, getSingleOrderController);

export default router;
