import { Kafka } from "kafkajs";

const kafka = new Kafka({
    clientId: "auth-service",
    brokers: ["localhost:9093"],
})

const producer = kafka.producer();

const connectToKafka = async () => {
    try {
        await producer.connect();
        console.log(`Auth producer connected.`);
    } catch (error) {
        console.log(`Failed to connect with Producer: ${error}`);
    }
}

export default { connectToKafka, producer };