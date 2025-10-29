const mysql = require('mysql2/promise');

// Konfigurasi koneksi MySQL
const dbConfig = {
  host: 'localhost',
  user: 'root',
  password: 'database',
  database: 'pretest_web_it'
};

async function initDB() {
  try {
    const connection = await mysql.createConnection(dbConfig);

    // Buat tabel produk
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS produk (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        harga DECIMAL(10,2) NOT NULL
      )
    `);

    // Buat tabel stock
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS stock (
        id INT AUTO_INCREMENT PRIMARY KEY,
        produk_id INT NOT NULL,
        jumlah INT NOT NULL,
        FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE CASCADE
      )
    `);

    // Buat tabel pembelian
    await connection.execute(`
      CREATE TABLE IF NOT EXISTS pembelian (
        id INT AUTO_INCREMENT PRIMARY KEY,
        produk_id INT NOT NULL,
        jumlah INT NOT NULL,
        status ENUM('pending', 'canceled', 'completed') DEFAULT 'pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (produk_id) REFERENCES produk(id) ON DELETE CASCADE
      )
    `);

    // Hapus data lama
    await connection.execute('DELETE FROM pembelian');
    await connection.execute('DELETE FROM stock');
    await connection.execute('DELETE FROM produk');

    // Masukkan data produk awal (10 produk)
    const produk = [
      ['Beras', 50000],
      ['Telur', 25000],
      ['Susu', 30000],
      ['Sayur', 15000],
      ['Daging Ayam', 60000],
      ['Gula', 20000],
      ['Minyak Goreng', 25000],
      ['Roti', 12000],
      ['Teh', 10000],
      ['Kopi', 15000]
    ];

    for (let item of produk) {
      await connection.execute(
        'INSERT INTO produk (nama, harga) VALUES (?, ?)',
        item
      );
    }

    // Masukkan stock awal (misal semua 100)
    const [rows] = await connection.execute('SELECT id FROM produk');
    for (let row of rows) {
      await connection.execute(
        'INSERT INTO stock (produk_id, jumlah) VALUES (?, ?)',
        [row.id, 100]
      );
    }

    // Masukkan beberapa data pembelian contoh
    const pembelianContoh = [
      [1, 2, 'pending'],  // 2 beras
      [3, 1, 'completed'], // 1 susu
      [5, 3, 'canceled'],  // 3 daging ayam
      [2, 6, 'pending'],   // 6 telur
      [7, 4, 'completed']  // 4 minyak goreng
    ];

    for (let p of pembelianContoh) {
      await connection.execute(
        'INSERT INTO pembelian (produk_id, jumlah, status) VALUES (?, ?, ?)',
        p
      );
    }

    console.log('Database, tabel, dan data awal termasuk pembelian berhasil dibuat!');
    process.exit(0);
  } catch (error) {
    console.error('Terjadi kesalahan:', error);
    process.exit(1);
  }
}

initDB();