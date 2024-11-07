const { Kafka } = require('kafkajs');

const kafka = new Kafka({
    clientId: 'weather-app-producer',
    brokers: ['kafka-container:9092']
});

const producer = kafka.producer();

const produceMessage = async (city) => {
    console.log("Connecting to kafka broker ......");
    await producer.connect();
    console.log("Connected to kafka broker ......");
    await producer.send({
        topic: 'weather-requests',
        messages: [{ key: city, value: city }]
    });
    console.log("Message sent ......");
    await producer.disconnect();
};

module.exports = produceMessage;
