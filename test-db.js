// test-db.js
const pool = require('./db/connection');

(async () => {
    try {
        const [rows] = await pool.query('SELECT NOW() AS waktu');
        console.log('✅ Koneksi ke MySQL sukses!', rows[0].waktu);
    } catch (err) {
        console.error('❌ Gagal konek:', err);
    }
})();
