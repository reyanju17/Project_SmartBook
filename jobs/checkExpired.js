// jobs/checkExpired.js
const cron = require('node-cron');
const pool = require('../db/connection'); // sesuaikan path relatif (ini untuk folder jobs di root)

async function checkAndEmptyExpiredRooms() {
  try {
    // ambil penyewa aktif yang masa sewanya sudah lewat
    const [rows] = await pool.query(
      `SELECT id, id_kamar, tanggal_sewa, lama_tinggal
       FROM penyewa
       WHERE status = 'aktif'
         AND DATE_ADD(tanggal_sewa, INTERVAL lama_tinggal MONTH) <= NOW()`
    );

    if (!rows.length) {
      console.log('[checkExpired] Tidak ada penyewa kadaluarsa.');
      return;
    }

    console.log(`[checkExpired] Ditemukan ${rows.length} penyewa kadaluarsa. Memproses...`);

    for (const p of rows) {
      const conn = await pool.getConnection();
      try {
        await conn.beginTransaction();

        // tandai penyewa selesai
        await conn.query(
          `UPDATE penyewa SET status = 'selesai', tanggal_selesai = NOW() WHERE id = ?`,
          [p.id]
        );

        // kosongkan kamar (sesuaikan kolom status sesuai DB mu: 'kosong' atau 'tersedia')
        await conn.query(
          `UPDATE kamar SET status = 'kosong' WHERE id = ?`,
          [p.id_kamar]
        );

        await conn.commit();
        console.log(`[checkExpired] Kamar ${p.id_kamar} dikosongkan (penyewa id ${p.id}).`);
      } catch (errTx) {
        await conn.rollback();
        console.error('[checkExpired] Gagal memproses penyewa id', p.id, errTx);
      } finally {
        conn.release();
      }
    }
  } catch (err) {
    console.error('[checkExpired] Error:', err);
  }
}

function startExpiredJob() {
  // jalankan sekali saat startup
  checkAndEmptyExpiredRooms().catch((e) => console.error(e));

  // jadwalkan: setiap jam pada menit ke-0 -> '0 * * * *'
  // Jika ingin setiap hari jam 00:00 gunakan '0 0 * * *'
  cron.schedule('0 * * * *', () => {
    console.log('[checkExpired] Menjalankan job pengecekan expired rooms...');
    checkAndEmptyExpiredRooms().catch((e) => console.error(e));
  });

  console.log('[checkExpired] Job scheduled: every hour at minute 0.');
}

module.exports = { startExpiredJob, checkAndEmptyExpiredRooms };

// Jika file dijalankan langsung (manual test): node jobs/checkExpired.js
if (require.main === module) {
  checkAndEmptyExpiredRooms()
    .then(() => process.exit(0))
    .catch((e) => {
      console.error(e);
      process.exit(1);
    });
}
