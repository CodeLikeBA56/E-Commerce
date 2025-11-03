import cors from "cors";
import express from "express";
import bodyParser from "body-parser";
import cookieParser from "cookie-parser";
import { ALLOWED_ORIGINS } from "./env.config.js";

// Middlewares
import { verifyToken } from "../middlewares/verifyToken.js";
    
// Routes
import authRouter from "../routes/auth.route.js";

const app = express();


// Middleware
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json({ limit: "16kb" }));
app.use(bodyParser.json());
app.use(cookieParser());

app.use(cors({ 
    credentials: true,
    origin: function(origin, callback) {
        if (!origin) return callback(null, true);
        if (ALLOWED_ORIGINS.includes(origin)) return callback(null, true);

        callback(new Error("Not allowed by cors"));
    },
}));

app.use("/api/auth", authRouter);

app.use((err, req, res, next) => {
    return res.status(err.status || 500).send(err.message || "");
})

export default app;