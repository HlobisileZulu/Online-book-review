const express = require('express');
const session = require('express-session');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());

app.use(session({
  secret: 'fingerprint_customer',
  resave: true,
  saveUninitialized: true
}));

const general = require('./router/general');
const customer = require('./router/auth_users');

app.use('/', general);
app.use('/customer', customer);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Server running on port ${PORT}');
});