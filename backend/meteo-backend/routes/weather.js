// const express = require('express');
// const router = express.Router();
// const axios = require('axios');

// const api_key = process.env.OPENWEATHER_API_KEY



// router.post('/weather', async (req, res) => {
//     const city = req.body.city;
//     console.log("Received city: ", req.body.city);
//     try {
//         const apiUrl = `http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
//         const response = await axios.get(apiUrl);
//         const weatherData = await response.data;
//         const data = {
//             city: city,
//             temperature: weatherData.main.temp + ' °C',
//             description: weatherData.weather[0].description,
//             humidity: weatherData.main.humidity + '%'
//         };
//         res.render('weather', { weatherData: data });
//     } catch (error) {
//         console.error('Error fetching weather data:', error);
//         res.render('weather', { weatherData: null, error: 'Error fetching weather data' });
//     }
// });

// router.get('/weather', (req, res) => {
//     res.render('weather', { weatherData: "" }); 
//     console.log("Here is your form");
// });


// module.exports = router;



const express = require('express');
const router = express.Router();
const axios = require('axios');

// Ensure the API key is loaded from the environment variables
const api_key = process.env.OPENWEATHER_API_KEY;

router.post('/weather', async (req, res) => {
    const city = req.body.city;
    console.log("Received city: ", city);

    try {
        console.log('Using API Key:', process.env.OPENWEATHER_API_KEY);
        const apiUrl = `http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}&units=metric`;
        const response = await axios.get(apiUrl);
        const weatherData = response.data;

        // Construct the data object to be returned
        const data = {
            city: city,
            temperature: weatherData.main.temp + ' °C',
            description: weatherData.weather[0].description,
            humidity: weatherData.main.humidity + '%',
            pressure: weatherData.main.pressure + ' hPa', // Adding pressure as an example additional field
            wind_speed: weatherData.wind.speed + ' m/s' // Adding wind speed as an example additional field
        };

        // Send the data as JSON response
        res.json({
            success: true,
            data: data
        });
    } catch (error) {
        console.error('Error fetching weather data:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching weather data',
            error: error
        });
    }
});

router.get('/weather', (req, res) => {
    // Returning an empty object or any initial data you want to provide for the form
    res.json({
        success: true,
        message: "Provide city parameter to get weather data"
    });
    console.log("Here is your form");
});

module.exports = router;
