const express = require('express')
const jwt = require('jsonwebtoken')
let books = require('./booksdb.js')
const regd_users = express.Router()

let users = []

const isValid = (username) => {
  return users.find(user => user.username === username)
}

const authenticatedUser = (username, password) => { //returns boolean
  const matchedUser = users.find(user => user.username === username)
  if (matchedUser.length) {
    return matchedUser.password === password
  }
  return false
}

// Only registered users can login
regd_users.post('/login', (req, res) => {
  const {username, password} = req.body
  if (!username || !password) return res.status(404).json({message: 'Username and passwords are required'})
  if (isValid(username) && authenticatedUser(username, password)) {
    let accessToken = jwt.sign({data: password}, 'access', {expiresIn: 60 * 60})
    req.session.authorization = {
      accessToken,
      username
    }
    res.status(200).json({message: 'Successfully logged in'})
  }
  return res.status(208).json({message: 'Invalid login'})
})

// Add a book review
regd_users.put('/auth/review/:isbn', (req, res) => {
  const {isbn} = req.params
  const {review} = req.query
  const {username} = req.session.authorization

  if (!isbn) {
    return res.status(400).json({message: 'ISBN is required.'})
  }

  if (!review) {
    return res.status(400).json({message: 'Review is required.'})
  }

  if (books[isbn]) {
    return res.status(404).json({message: 'Book not found'})
  } else {
    books[isbn].reviews[username] = review
    return res.status(200).json({message: `Review for book ${isbn} updated!`})
  }
})

regd_users.delete('auth/review/:isbn', (req, res) => {
  const isbn = req.params.isbn
  const username = req.session.authorization.username

  if (!isbn) {
    return res.status(400).json({
      message: 'ISBN is required'
    })
  }

  if (!username) {
    return res.status(403).json({
      message: 'User not authenticated'
    })
  }

  const book = books[isbn]
  if (!book) {
    return res.status(404).json({
      message: 'Book not found'
    })
  }

  delete book.reviews[username]
  return res.status(200).json({message: 'Review deleted!'})

})

module.exports.authenticated = regd_users
module.exports.isValid = isValid
module.exports.users = users
