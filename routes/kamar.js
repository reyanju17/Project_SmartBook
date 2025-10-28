const express = require('express');
const router = express.Router();
const pool = require('../db/connection');

// ✅ GET semua kamar (bisa filter lantai)
router.get('/kamar', async (req, res) => {
    const { lantai } = req.query;

    try {
        let query = 'SELECT * FROM kamar';
        let params = [];

        if (lantai) {
            query += ' WHERE lantai = ?';
            params.push(parseInt(lantai, 10));
        }

        query += ' ORDER BY nama_kamar ASC';

        const [rows] = await pool.query(query, params);
        res.json(rows);
    } catch (error) {
        console.error('Error ambil kamar:', error);
        res.status(500).json({ message: 'Gagal mengambil data kamar' });
    }
});

// ✅ POST: Tambah kamar baru
router.post('/kamar', async (req, res) => {
    const { nama_kamar, lantai } = req.body;

    if (!nama_kamar || !lantai) {
        return res.status(400).json({ message: 'Nama kamar dan lantai wajib diisi.' });
    }

    try {
        const [result] = await pool.query(
            'INSERT INTO kamar (nama_kamar, lantai, status) VALUES (?, ?, "kosong")',
            [nama_kamar, lantai]
        );

        res.status(201).json({
            message: '✅ Kamar berhasil ditambahkan!',
            id: result.insertId
        });
    } catch (error) {
        console.error('Error tambah kamar:', error);
        res.status(500).json({ message: '❌ Gagal menambah kamar' });
    }
});

// ✅ PUT: Update nama kamar
router.put('/kamar/:id', async (req, res) => {
    const { id } = req.params;
    const { nama_kamar } = req.body;

    if (!nama_kamar) {
        return res.status(400).json({ message: 'Nama kamar wajib diisi.' });
    }

    try {
        const [result] = await pool.query(
            'UPDATE kamar SET nama_kamar = ? WHERE id = ?',
            [nama_kamar, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Kamar tidak ditemukan.' });
        }

        res.json({ message: '✅ Nama kamar berhasil diupdate!' });
    } catch (error) {
        console.error('Error update kamar:', error);
        res.status(500).json({ message: 'Gagal update nama kamar.' });
    }
});

// ✅ DELETE: Hapus kamar
router.delete('/kamar/:id', async (req, res) => {
    const { id } = req.params;

    try {
        // Hapus penyewa dulu (agar foreign key tidak error)
        await pool.query('DELETE FROM penyewa WHERE id_kamar = ?', [id]);

        // Hapus kamar
        const [result] = await pool.query('DELETE FROM kamar WHERE id = ?', [id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Kamar tidak ditemukan.' });
        }

        res.json({ message: '🗑️ Kamar berhasil dihapus.' });
    } catch (error) {
        console.error('Error hapus kamar:', error);
        res.status(500).json({ message: 'Gagal menghapus kamar.' });
    }
});


// ✅ POST: Tambah penyewa baru
router.post('/penyewa', async (req, res) => {
    const { nama, no_telp, tanggal_sewa, lama_tinggal, id_kamar } = req.body;

    try {
        await pool.query(
            'INSERT INTO penyewa (nama, no_telp, tanggal_sewa, lama_tinggal, id_kamar) VALUES (?, ?, ?, ?, ?)',
            [nama, no_telp, tanggal_sewa, lama_tinggal, id_kamar]
        );
        await pool.query('UPDATE kamar SET status = "terisi" WHERE id = ?', [id_kamar]);
        res.json({ message: 'Penyewa berhasil ditambahkan dan kamar diupdate!' });
    } catch (error) {
        console.error('Error tambah penyewa:', error);
        res.status(500).json({ message: 'Gagal menambah penyewa' });
    }
});

// ✅ PATCH: Kosongkan kamar
router.patch('/kamar/:id/kosongkan', async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query('UPDATE kamar SET status = "kosong" WHERE id = ?', [id]);
        await pool.query('DELETE FROM penyewa WHERE id_kamar = ?', [id]);
        res.json({ message: `Kamar ${id} berhasil dikosongkan.` });
    } catch (error) {
        console.error('Error kosongkan kamar:', error);
        res.status(500).json({ message: 'Gagal mengosongkan kamar' });
    }
});

// ✅ PUT: Update data penyewa
router.put('/penyewa/:id', async (req, res) => {
    const { id } = req.params;
    const { nama, no_telp, tanggal_sewa, lama_tinggal } = req.body;

    try {
        const [result] = await pool.query(
            `UPDATE penyewa SET nama=?, no_telp=?, tanggal_sewa=?, lama_tinggal=? WHERE id=?`,
            [nama, no_telp, tanggal_sewa, lama_tinggal, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Penyewa tidak ditemukan." });
        }

        res.json({ message: "✅ Data penyewa berhasil diupdate!" });
    } catch (error) {
        console.error("Error update penyewa:", error);
        res.status(500).json({ message: "Gagal update data penyewa." });
    }
});

// ✅ GET: Ambil penyewa berdasarkan id kamar
router.get('/penyewa', async (req, res) => {
    const { kamar } = req.query;
    try {
        const [rows] = await pool.query('SELECT * FROM penyewa WHERE id_kamar = ?', [kamar]);
        res.json(rows[0] || null);
    } catch (err) {
        console.error('Error ambil penyewa:', err);
        res.status(500).json({ message: 'Gagal ambil data penyewa' });
    }
});

// ✅ PUT: Edit data kamar
router.put('/kamar/:id', async (req, res) => {
    const { id } = req.params;
    const { nama_kamar, lantai } = req.body;

    if (!nama_kamar || !lantai) {
        return res.status(400).json({ message: 'Nama kamar dan lantai wajib diisi.' });
    }

    try {
        const [result] = await pool.query(
            'UPDATE kamar SET nama_kamar = ?, lantai = ? WHERE id = ?',
            [nama_kamar, lantai, id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Kamar tidak ditemukan.' });
        }

        res.json({ message: '✅ Data kamar berhasil diperbarui!' });
    } catch (error) {
        console.error('Error update kamar:', error);
        res.status(500).json({ message: '❌ Gagal memperbarui kamar.' });
    }
});


module.exports = router;
