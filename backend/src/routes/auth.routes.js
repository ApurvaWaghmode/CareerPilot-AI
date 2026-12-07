const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/auth.controller");
const authmMiddleware = require("../middlewares/auth.middleware.js");
/**
 * @route POST /api/auth/register
 * @description Register a new user
 * @acess publi
 */

authRouter.post("/register",authController.registerUser)

/**
 * @route POST /api/auth/login
 * @description login a user with email and password
 * @acess publi
 */
authRouter.post("/login",authController.loginUser)

/**
 * @route GET /api/auth/logout
 * @description clear token from user cookie and add token in blacklist
 * @acces public
 */
authRouter.get("/logout",authController.logoutUser)

/**
 * @route GET /api/auth/get-me
 * @description get current loggedin user
 * @acces private
 */

authRouter.get("/get-me", authmMiddleware.authUser,authController.getUser);

module.exports = authRouter;