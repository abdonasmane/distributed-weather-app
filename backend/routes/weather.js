const express = require('express');
const router = express.Router();
const axios = require('axios');

const api_key = process.env.OPENWEATHER_API_KEY



router.post('/weather', async (req, res) => {
    const city = req.body.city;
    console.log("Received city: ", req.body.city);
    try {
        const apiUrl = `http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
        const response = await axios.get(apiUrl);
        const weatherData = response.data;
        const data = {
            city: city,
            temperature: weatherData.main.temp + ' °C',
            description: weatherData.weather[0].description,
            humidity: weatherData.main.humidity + '%'
        };
        res.render('weather', { weatherData: data });
    } catch (error) {
        console.error('Error fetching weather data:', error);
        res.render('weather', { weatherData: null, error: 'Error fetching weather data' });
    }
});

router.get('/weather', (req, res) => {
    res.render('weather', { weatherData: "" }); 
    console.log("Here is your form");
});


module.exports = router;