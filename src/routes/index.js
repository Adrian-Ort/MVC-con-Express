const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');

// End-point de prueba solicitado: /path
router.get('/path', (req, res) => {
  res.send('Ruta /path funcionando ✅');
});

// Lista de libros solicitada: /bookList
router.get('/bookList', booksController.listBooks);

// *** NUEVO end-point + vista: libro por índice ***
// Muestra un libro por índice mediante parámetro de ruta
router.get('/bookList/:index', booksController.showBookByIndex);

// Home -> redirige a la lista
router.get('/', (req, res) => res.redirect('/bookList'));

module.exports = router;

