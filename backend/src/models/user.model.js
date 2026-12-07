const mongoose = require("mongoose");

const userSchem = new mongoose.Schema({
    username : {
        type : String,
        unique : [true, "Username already exists"],
        required : true
    },

    email : {
        type : String,
        unique : [true, "Email already created with this eamil address"],
        required : true

    },
    password : {
        type : String, 
        required : true
    }

});

const userModel = mongoose.model("Users",userSchem);

module.exports = userModel;