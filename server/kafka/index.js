import { Kafka } from "kafkajs";

const kafka = new Kafka({
    clientId: "kafka-service",
    brokers: ["localhost:9093"],
})

const admin = kafka.admin();

const topicsToList = [
    { topic: "payment-successful", numPartitions: 1, replicationFactor: 1 },
    { topic: "order-successful", numPartitions: 1, replicationFactor: 1 },
    { topic: "email-successful", numPartitions: 1, replicationFactor: 1 },
];

const run = async () => {
    await admin.connect();
    const existedTopics = await admin.listTopics();
    
    const topics = topicsToList.filter(({topic}) => !existedTopics.includes(topic))
    if (topics.length) {
        const result = await admin.createTopics({ topics }); // returns boolean;
    }

    await admin.disconnect();
}

run().catch(console.error);