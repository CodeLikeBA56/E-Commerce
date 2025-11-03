import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { Kafka } from "kafkajs";
import connectToMongoDB from "./config/mongoose.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(cookieParser());

app.use((err, req, res, next) => {
    res.status(err.status || 500).send(err.message || "");
})

const kafka = new Kafka({
    clientId: "payment-service",
    brokers: ["localhost:9093"],
})

const producer = kafka.producer();

const connectToKafka = async () => {
    try {
        await producer.connect();
        console.log(`Producer connected`);
    } catch (error) {
        console.log(`Failed to connect with Producer: ${error}`);
    }
}

connectToKafka()
    .then(connectToMongoDB)
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on PORT: ${PORT}`);
        });
    })
    .catch((error) => {
        console.log(`Error connecting to server:${error}`);
    })
