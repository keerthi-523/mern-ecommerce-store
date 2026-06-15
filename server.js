const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// సెక్యూరిటీ కోసం సీక్రెట్ కీ అండ్ లోకల్ కనెక్షన్ స్ట్రింగ్
process.env.JWT_SECRET = 'my_super_secret_key_123'; 
const mongoURI = 'mongodb://localhost:27017/mystore'; 

// MongoDB Connection
mongoose.connect(mongoURI)
  .then(() => console.log('MongoDB Connected Successfully via Compass! 🎉'))
  .catch(err => console.error('Database connection error:', err));

app.get('/', (req, res) => res.send('E-commerce Backend APIs are Ready!'));

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/products', require('./routes/products'));
app.use('/api/orders', require('./routes/orders'));

// బ్రౌజర్ బ్లాక్ చేయని సేఫ్ పోర్ట్ 5050
const PORT = 5050; 
app.listen(PORT, () => console.log(`Server operating perfectly on port ${PORT} 🔥`));