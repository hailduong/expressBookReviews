const axios = require('axios')
const BASE_URL = 'http://localhost:5001'

// Get book list
const getBookList = async () => {
  try {
    const books = await axios.get(`${BASE_URL}/`)
    return books.data
  } catch (error) {
    console.error('Error fetching book list:', error)
    throw error
  }
}

// Get book details by ISBN
const getBookByISBN = async (isbn) => {
  try {
    const book = await axios.get(`${BASE_URL}/isbn/${isbn}`)
    return book.data
  } catch (error) {
    console.error('Error fetching book by ISBN:', error)
    throw error
  }
}

// Get book by author
const getBookByAuthor = async (author) => {
  try {
    const books = await axios.get(`${BASE_URL}/author/${author}`)
    return books.data
  } catch (error) {
    console.error('Error fetching books by author:', error)
    throw error
  }
}

const getBookByTitle = async (title) => {
  try {
    const book = await axios.get(`${BASE_URL}/title/${title}`)
    return book
  } catch (error) {
    console.error('Error fetching book by title:', error)
    throw error
  }
}

async function runAsyncTasks() {
  try {
    console.log("--- Task 10: Get All Books ---");
    const allBooks = await getBookList();
    console.log("Successfully retrieved all books. Total count:", Object.keys(allBooks).length);

    console.log("\n--- Task 11: Search by ISBN (Success) ---");
    const bookISBN = await getBookByISBN(1); // Use a valid ISBN
    console.log("Book details for ISBN 1:", bookISBN);

    console.log("\n--- Task 12: Search by Author (Success) ---");
    const booksAuthor = await getBookByAuthor("Chinua Achebe");
    console.log("Books by Chinua Achebe:", booksAuthor);

    console.log("\n--- Task 13: Search by Title (Success) ---");
    const booksTitle = await getBookByTitle("Fairy tales");
    console.log("Books titled 'Fairy tales':", booksTitle);

    // Example of handling an error (Task 11 failure)
    console.log("\n--- Task 11: Search by ISBN (Failure) ---");
    await getBookByISBN(99);

  } catch (error) {
    // This catches errors re-thrown by the individual functions (e.g., 404 Not Found)
    console.error("An API call failed in runAsyncTasks.");
  }
}
runAsyncTasks()
