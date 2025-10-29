const express = require('express');
const router = express.Router();
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./database.sqlite');

router.get('/products', (req, res) => {
  const sql = `SELECT p.*, s.quantity FROM products p LEFT JOIN stock s ON p.id = s.product_id`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.render('admin_products', { products: rows, title: 'Products' });
  });
});

router.get('/purchases', (req, res) => {
  const sql = `SELECT pu.*, p.name as product_name FROM purchases pu JOIN products p ON pu.product_id = p.id ORDER BY pu.created_at DESC`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.render('admin_purchases', { purchases: rows, title: 'Purchases' });
  });
});

router.get('/purchases/new', (req, res) => {
  const sql = `SELECT p.*, s.quantity FROM products p LEFT JOIN stock s ON p.id = s.product_id`;
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).send(err.message);
    res.render('new_purchase', { products: rows, error: null, title: 'New Purchase' });
  });
});

router.post('/purchases', (req, res) => {
  const { product_id, qty, customer_name } = req.body;
  const qtyNum = parseInt(qty, 10);

  db.get('SELECT * FROM stock WHERE product_id = ?', [product_id], (err, stockRow) => {
    if (err) return res.status(500).send(err.message);
    const available = stockRow ? stockRow.quantity : 0;
    if (qtyNum > available) {
      db.all(`SELECT p.*, s.quantity FROM products p LEFT JOIN stock s ON p.id = s.product_id`, [], (err2, rows) => {
        return res.render('new_purchase', { products: rows, error: 'Stock tidak cukup', title: 'New Purchase' });
      });
    } else {
      db.get('SELECT price FROM products WHERE id = ?', [product_id], (err3, prod) => {
        if (err3) return res.status(500).send(err3.message);
        const total = (prod.price * qtyNum);
        db.run('INSERT INTO purchases (product_id, qty, total_price, customer_name, status) VALUES (?,?,?,?,?)',
          [product_id, qtyNum, total, customer_name || null, 'completed'],
          function (err4) {
            if (err4) return res.status(500).send(err4.message);
            db.run('UPDATE stock SET quantity = quantity - ? WHERE product_id = ?', [qtyNum, product_id], (err5) => {
              if (err5) console.error(err5);
              res.redirect('/admin/purchases');
            });
          });
      });
    }
  });
});

router.post('/purchases/:id/cancel', (req, res) => {
  const id = req.params.id;
  db.get('SELECT * FROM purchases WHERE id = ?', [id], (err, purchase) => {
    if (err) return res.status(500).send(err.message);
    if (!purchase) return res.status(404).send('Not found');
    if (purchase.status === 'cancelled') return res.redirect('/admin/purchases');

    db.run('UPDATE purchases SET status = ? WHERE id = ?', ['cancelled', id], (err2) => {
      if (err2) return res.status(500).send(err2.message);
      db.run('UPDATE stock SET quantity = quantity + ? WHERE product_id = ?', [purchase.qty, purchase.product_id], (err3) => {
        if (err3) console.error(err3);
        res.redirect('/admin/purchases');
      });
    });
  });
});

module.exports = router;