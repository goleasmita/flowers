import express from "express";
import {
  createUserController,
  deleteUsersController,
  getUsersController,
  loginController,
  registerController,
  testController,
  updateUsersController,
  getWishlistController,
  addWishlistController,
  removeWishlistController,
  getCustomerWishlistController,
} from "../controllers/authController.js";
import { isAdmin, requireSignIn } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/test", requireSignIn, isAdmin, testController);

//get users
router.get("/users", requireSignIn, isAdmin, getUsersController);

//delete
router.delete("/users/:id", requireSignIn, isAdmin, deleteUsersController);

//edit
router.put("/users/:id", requireSignIn, isAdmin, updateUsersController);

//create
router.post("/users", requireSignIn, isAdmin, createUserController);

// CUSTOMER WISHLIST
router.get("/wishlist", requireSignIn, getWishlistController);

router.post("/wishlist/:productId", requireSignIn, addWishlistController);

router.delete("/wishlist/:productId", requireSignIn, removeWishlistController);

// ADMIN: VIEW CUSTOMER WISHLIST
router.get(
  "/users/:id/wishlist",
  requireSignIn,
  isAdmin,
  getCustomerWishlistController,
);

export default router;
