const express = require('express');
const router = express.Router();
const axios = require('axios');

router.get('/', async (req, res) => {
    const api_key = process.env.OPENWEATHER_API_KEY
    const url = `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${api_key}`;
    try {
        const response = await axios.get(url);
        res.render('weather', { weather: response.data });
    } catch (error) {
        res.status(500).send(error.toString());
    }
});

module.exports = router;
