const express = require('express');
const router = express.Router();
const mysql = require('mysql2');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'database',
  database: 'pretest_web_it'
});

router.get('/', (req, res) => {
  db.query('SELECT p.id, p.nama, p.harga, s.jumlah FROM produk p JOIN stok s ON p.id = s.produk_id', (err, results) => {
    if (err) throw err;
    res.render('index', { produk: results });
  });
});

router.post('/beli', (req, res) => {
  const { produk_id, jumlah } = req.body;
  db.query('INSERT INTO pembelian (produk_id, jumlah) VALUES (?, ?)', [produk_id, jumlah], (err, results) => {
    if (err) throw err;
    db.query('UPDATE stok SET jumlah = jumlah - ? WHERE produk_id = ?', [jumlah, produk_id], (err2) => {
      if (err2) throw err2;
      res.redirect('/');
    });
  });
});

router.post('/cancel', (req, res) => {
  const { id, produk_id, jumlah } = req.body;
  db.query('UPDATE pembelian SET status="batal" WHERE id=?', [id], (err) => {
    if (err) throw err;
    db.query('UPDATE stok SET jumlah = jumlah + ? WHERE produk_id = ?', [jumlah, produk_id], (err2) => {
      if (err2) throw err2;
      res.redirect('/');
    });
  });
});

module.exports = router;