import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { 
    ACCESS_TOKEN_SECRET, 
    ACCESS_TOKEN_EXPIRY, 
    REFRESH_TOKEN_SECRET, 
    REFRESH_TOKEN_EXPIRY
} from "../config/env.config.js";

const { Schema, model, models } = mongoose;

const userSchema = new Schema(
    {
        username: { 
            type: String, 
            required: true, 
            trim: true,
        },
        email: { 
            type: String, 
            index: true,
            unique: true,
            required: true, 
            lowercase: true, 
        },
        password: { 
            type: String, 
            required: [true, 'Password is required.'],
        },
        refreshToken: { 
            type: String, 
            default: "",
        },
    },
    {
        timestamps: true,
    }
);

userSchema.pre("save", async function (next) {
    if(!this.isModified("password")) return next();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    this.password = hashedPassword;
    next();
});

userSchema.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password)
}

userSchema.methods.generateAccessToken = async function() {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username,
        }, 
        ACCESS_TOKEN_SECRET, 
        { 
            expiresIn: ACCESS_TOKEN_EXPIRY 
        }
    );
}

userSchema.methods.generateRefreshToken = async function () {
    return jwt.sign(
        { 
            _id: this._id,
        },
        REFRESH_TOKEN_SECRET,
        {
            expiresIn: REFRESH_TOKEN_EXPIRY,
        }
    )
}

export default models.User || model("User", userSchema);