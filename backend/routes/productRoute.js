import express from "express";
import upload from "../middlewares/uploadMiddleware.js";
import {
  createProductsController,
  deleteProductsController,
  getProductsController,
  getSingleProductController,
  updateProductController,
} from "../controllers/productController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/hello", (req, res) => {
  console.log("HELLO ROUTE HIT");
  res.send("Hello Product Route");
});

//detail
router.get(
  "/:id",
  (req, res, next) => {
    console.log("GET PRODUCT ID:", req.params.id);
    next();
  },
  getSingleProductController,
);

//get
router.get("/", getProductsController);

//create
router.post(
  "/create",
  requireSignIn,
  isAdmin,
  upload.single("photo"),
  createProductsController,
);

router.get("/hello", (req, res) => {
  res.send("Hello Product Route");
});

//update
router.put(
  "/:id",
  requireSignIn,
  isAdmin,
  upload.single("photo"),
  updateProductController,
);

console.log("✅ Product routes loaded");

router.delete("/test", (req, res) => {
  res.send("Delete route working");
});

//delete
router.delete("/:id", requireSignIn, isAdmin, deleteProductsController);

export default router;
