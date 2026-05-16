const axios = require('axios');

async function getAllBooks(){
  const res = await axios.get('http://localhost:5000/');
  console.log(res.data);
}

function getByISBN(){
  axios.get('http://localhost:5000/isbn/1')
  .then(res => console.log(res.data));
}

function getByAuthor(){
  axios.get('http://localhost:5000/author/Chinua Achebe')
  .then(res => console.log(res.data));
}

function getByTitle(){
  axios.get('http://localhost:5000/title/Things Fall Apart')
  .then(res => console.log(res.data));
}

getAllBooks();
getByISBN();
getByAuthor();
getByTitle();