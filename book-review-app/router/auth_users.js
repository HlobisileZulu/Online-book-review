const express = require('express');
const jwt = require('jsonwebtoken');
const router = express.Router();
const books = require('../booksdb');

let users = [];

function isValidUser(username){
  return users.some(u => u.username === username);
}

router.post('/register', (req,res)=>{
  const {username,password} = req.body;

  if(!username || !password){
    return res.status(400).json({message:'Missing data'});
  }

  if(isValidUser(username)){
    return res.status(409).json({message:'User already exists'});
  }

  users.push({username,password});
  res.json({message:'User registered successfully'});
});

router.post('/login', (req,res)=>{
  const {username,password} = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if(!user){
    return res.status(401).json({message:'Invalid login'});
  }

  const token = jwt.sign({username}, 'secret_key', {expiresIn:'1h'});
  res.json({message:'Login successful', token});
});

function verifyToken(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({message:'Token missing'});

  const token = auth.split(' ')[1];
  jwt.verify(token,'secret_key',(err,data)=>{
    if(err) return res.status(403).json({message:'Invalid token'});
    req.user = data.username;
    next();
  });
}

router.put('/auth/review/:isbn', verifyToken, (req,res)=>{
  const isbn = req.params.isbn;
  const {review} = req.body;

  books[isbn].reviews[req.user] = review;
  res.json({message:'Review added/updated'});
});

router.delete('/auth/review/:isbn', verifyToken, (req,res)=>{
  const isbn = req.params.isbn;
  delete books[isbn].reviews[req.user];
  res.json({message:'Review deleted'});
});

module.exports = router;