const books = require('../models/books');

exports.listBooks = (req, res) => {
  res.render('bookList', { books });
};

exports.showBookByIndex = (req, res) => {
  const index = parseInt(req.params.index, 10);
  if (Number.isNaN(index) || index < 0 || index >= books.length) {
    return res.status(404).render('bookDetail', { book: null, index });
  }
  const book = books[index];
  res.render('bookDetail', { book, index });
};
