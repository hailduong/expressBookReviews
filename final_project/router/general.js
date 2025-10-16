const express = require('express')
let books = require('./booksdb.js')
let isValid = require('./auth_users.js').isValid
let users = require('./auth_users.js').users
const public_users = express.Router()


public_users.post('/register', (req, res) => {
  //Write your code here
  return res.status(501).json({message: 'Yet to be implemented'})
})

// Get the book list available in the shop
public_users.get('/', function (req, res) {
  return res.status(200).json(books)
})

// Get book details based on ISBN
public_users.get('/isbn/:isbn', function (req, res) {
  const isbn = req.params.isbn
  const foundBook = books[isbn]
  if (foundBook) {
    return res.status(200).json(foundBook)
  } else {
    return res.status(404).json({message: 'Book not found'})
  }

})

// Get book details based on author
public_users.get('/author/:author', function (req, res) {
  const authorName = req.params.author
  let foundBooks = Object.values(books).filter(book => book.author === authorName)
  if (foundBooks.length) {
    return res.status(200).json(foundBooks)
  } else {
    return res.status(404).json({message: 'Books not found for this author'})
  }
})

// Get all books based on title
public_users.get('/title/:title', function (req, res) {
  const title = req.params.title
  let foundBooks = Object.values(books).filter(book => book.title === title)
  if (foundBooks.length) {
    return res.status(200).json(foundBooks)
  } else {
    return res.status(404).json({message: 'Books not found for this title'})
  }
})

//  Get book review
public_users.get('/review/:isbn', function (req, res) {
  const isbn = req.params.isbn
  const foundBook = books[isbn]
  if (foundBook) {
    return res.status(200).json(foundBook.reviews || {})
  }
  return res.status(404).json({message: 'Reviews in e not found'})

})

module.exports.general = public_users
