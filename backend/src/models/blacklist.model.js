const mongoose = require("mongoose");

const blacklistTokenSchema = new mongoose.Schema({

    token: {
        type: String,
        required: [true, "Token is required"],
        unique: true
    },

    expiresAt: {
        type: Date,
        required: true
    }

}, { timestamps: true });

// Automatically delete expired tokens
blacklistTokenSchema.index(
    { expiresAt: 1 },
    { expireAfterSeconds: 0 }
);

const tokenBlacklistModel = mongoose.model(
    "BlacklistToken",
    blacklistTokenSchema
);

module.exports = tokenBlacklistModel;