const User = require('../models/User');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Register a new user
const addUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    console.log('username and password: ' + username + password);

    if (!username || !password) {
      return res.status(400).send('Username and password are required.');
    }

    const user = new User({ username, password });
    console.log('user object is instantiated' + user);
    await user.save();
    console.log('user object is added');
    res.status(201).send({ message: 'User registered successfully' });
  } catch (error) {
    res.status(400).send({ error: 'Error registering user' });
  }
};

// Login user
const loginUser = async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (user && await user.comparePassword(password)) {
      const token = jwt.sign({ username }, process.env.JWT_SECRET, { expiresIn: '1h' });
      console.log('Token:', token);
      res.send({ message: 'Login successful', token }); // Include token in the response
    } else {
      res.status(400).send({ error: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).send({ error: 'Error logging in' });
  }
};

// Middleware to authenticate user
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).send({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).send({ error: 'Invalid token' });
    }
    req.user = user; // Attach user to request object
    next();
  });
};

const getCities = async (req, res) => {
  try {
    const { username } = req.user; // Extracted from token
    if (!username) {
      return res.status(401).send({ error: 'User not authenticated' });
    }

    // Find the user in the database
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).send({ error: 'User not found' });
    }

    // Send the list of favorite cities
    res.send({ favorites: user.favorites });
  } catch (error) {
    res.status(500).send({ error: 'Error fetching favorite cities' });
  }
};


// Add favorite city
const addFavoriteCity = async (req, res) => {
  try {
    const { username } = req.user; // Extracted from token
    const { city_name } = req.body;


    const user = await User.findOne({ username });
    if (user) {
      user.favorites.push({
        city_name,
        rain_alert: null, 
      });
      await user.save();
      res.send({ message: 'City added to favorites' });
    } else {
      res.status(404).send({ error: 'User not found' });
    }
  } catch (error) {
    res.status(500).send({ error: 'Error adding favorite' });
  }
};

// Remove favorite city
const deleteFavoriteCity = async (req, res) => {
  try {
    const { username } = req.user; // Extracted from token
    const { city_name } = req.body;



    const user = await User.findOne({ username });
    if (user) {
      user.favorites = user.favorites.filter(fav => fav.city_name !== city_name);
      await user.save();
      res.send({ message: 'City removed from favorites' });
    } else {
      res.status(404).send({ error: 'User not found' });
    }
  } catch (error) {
    res.status(500).send({ error: 'Error removing favorite' });
  }
};

module.exports = {addUser, loginUser, getCities,addFavoriteCity, deleteFavoriteCity, authenticate };
