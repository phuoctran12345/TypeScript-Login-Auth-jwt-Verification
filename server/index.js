const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const { connect } = require('./connection_DB/config.js');

const app = express();
app.use(cors());
app.use(morgan('combined'));
app.use(express.json());

// Kết nối MongoDB trước khi load routes
console.log('Connecting to MongoDB...');
connect().then(() => {

  
  console.log('MongoDB connected successfully!');
  
  // Đường dẫn router KHÔNG có khoảng trắng
  console.log('Loading routes...');
  const userRoutes = require('./UserRoutes/UserRoutes.js');
  console.log('Routes loaded:', userRoutes);
  app.use('/', userRoutes); 

  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server still running on [PORT]: ${PORT}`);
    console.log('Available routes:');
    console.log('- POST /user/register');
    console.log('- POST /login');


  });
}).catch((error) => {
  console.error('Failed to connect to MongoDB:', error);
  process.exit(1);
});

app.get('/test', (req, res) => {
  res.json('Helllooooo');
});