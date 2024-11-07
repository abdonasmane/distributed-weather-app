const { Kafka } = require('kafkajs');

const kafka = new Kafka({
    clientId: 'weather-app-consumer',
    brokers: ['kafka-container:9092']
});

const consumer = kafka.consumer({ groupId: 'weather-group' });
let weatherResponses = {};

const consumeMessages = async () => {
    await consumer.connect();
    await consumer.subscribe({ topic: 'weather-responses', fromBeginning: true });

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            const weatherData = JSON.parse(message.value.toString());
            const city = message.key.toString();
            weatherResponses[city] = weatherData;  // Store the response for retrieval
            console.log(`Received weather data for ${city}:`, weatherData);
        },
    });
};

consumeMessages();

module.exports = {
    getWeatherResponse: (city) => weatherResponses[city],
    weatherResponses
};
