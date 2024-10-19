const express = require('express');
const router = express.Router();
const axios = require('axios');

const api_key = process.env.OPENWEATHER_API_KEY


router.get('/', async (req, res) => {
    const { city, type } = req.body;
    // const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;
    // try {
    //     const response = await axios.get(url);
    //     
    // } catch (error) {
    //     
    // }
    try {
        let weatherApiUrl = "";
        if (type == "daily") {
            weatherApiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;
        }
        const response = await axios.get(weatherApiUrl);
        const data = response.data;
        res.render('weather', { weather: data });
    } catch (error) {
        res.status(500).send(error.toString());
    }
});
module.exports = router;

