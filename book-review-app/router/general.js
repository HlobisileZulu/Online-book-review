const express = require('express');
const router = express.Router();
const books = require('../booksdb');

router.get('/', (req,res)=>{
  res.json(books);
});

router.get('/isbn/:isbn', (req,res)=>{
  res.json(books[req.params.isbn]);
});

router.get('/author/:author', (req,res)=>{
  const author = req.params.author.toLowerCase();
  const result = Object.values(books).filter(
    b => b.author.toLowerCase() === author
  );
  res.json(result);
});

router.get('/title/:title', (req,res)=>{
  const title = req.params.title.toLowerCase();
  const result = Object.values(books).filter(
    b => b.title.toLowerCase() === title
  );
  res.json(result);
});

router.get('/review/:isbn', (req,res)=>{
  res.json(books[req.params.isbn].reviews);
});

module.exports = router;