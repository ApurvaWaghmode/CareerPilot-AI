const userModel = require("../models/user.model.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const tokenBlacklistModel = require("../models/blacklist.model.js");
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    maxAge: 24 * 60 * 60 * 1000
};

/**
 * @name registerUserController
 * @description Register a new user
 * @access public
 */

async function registerUser(req, res) {
    try {
        // const { username, email, password } = req.body;
        const username = req.body.username?.trim();
        const email = req.body.email?.trim().toLowerCase();
        const password = req.body.password;

        // 1. Validate input
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "Please provide username, email and password"
            });
        }

        // 2. Check existing user
        const isUserAlreadyExists = await userModel.findOne({
            $or: [{ username }, { email }]
        });

        if (isUserAlreadyExists) {
            return res.status(409).json({
                message: "Account already exists with this email or username"
            });
        }

        // 3. Hash password
        const hash = await bcrypt.hash(password, 10);

        // 4. Create user
        const user = await userModel.create({
            username,
            email,
            password: hash
        });

        // 5. Generate JWT
        const token = jwt.sign(
            {
                id: user._id,
                username: user.username
            },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        // 6. Store token in cookie
       res.cookie("token", token, cookieOptions);

        // 7. Send response
        return res.status(201).json({
            message: "User registered successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}




/**
 * @name loginUser
 * @description login a user with eamil and pass
 * @access public
 */

async function loginUser(req,res){
   try{
      const {email,password} = req.body;
    
    const user = await userModel.findOne({email});
    if(!user){
        return res.status(400).json({
            message : "Invalid email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password); 

    if(!isPasswordValid){
        return res.status(400).json({
            message : "Invalid email or password"
        });
    }

    // Generate JWT
    const token = jwt.sign(
         {
            id: user._id,
            username: user.username
        },
            process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );
    
    res.cookie("token", token, cookieOptions);
    res.status(200).json({
        message : "User LoggedIn suceesfully",
        user : {
            id : user._id,
            username : user.username,
            email : user.email
        }
    })
   } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }


    }



    /**
 * @name logoutUser
 * @description logout a user with eamil and pass
 * @access public
 */
async function logoutUser(req, res) {
    try {
        const token = req.cookies.token;

        if (token) {
            // Decode JWT
            const decoded = jwt.decode(token);

            if (decoded && decoded.exp) {

                // Convert Unix seconds into JavaScript Date
                const expiresAt = new Date(decoded.exp * 1000);

                // Store token and expiration date
                await tokenBlacklistModel.create({
                    token,
                    expiresAt
                });
            }
        }

        res.clearCookie("token", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax"
        });

        return res.status(200).json({
            message: "User logged out successfully"
        });

    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}


    /**
 * @name get-user
 * @description get currrent loggedin 
 * @access private
 */

async function getUser(req, res) {
    try {
        const user = await userModel.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        return res.status(200).json({
            message: "User details fetched successfully",
            user: {
                id: user._id,
                username: user.username,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Get user error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
}
    
module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    getUser
} ;