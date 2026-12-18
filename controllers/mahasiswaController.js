const express = require('express');
const router = express.Router();
const db = require('../models/db');
const validasiMahasiswa = require('../middleware/validasiMahasiswa');
const auth = require('../middleware/auth');

// GET /mahasiswa (Semua data)
router.get('/', (req, res) => {
    db.query('SELECT * FROM mahasiswa', (error, results) => {
        if (error) {
            console.error('Error fetching mahasiswa data:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
        res.json(results);
    });
});

// GET /mahasiswa/nama/:nama (Spesifik berdasarkan Nama)
router.get('/nama/:nama', (req, res) => {
    const { nama } = req.params;
    db.query('SELECT * FROM mahasiswa WHERE nama = ?', [nama], (error, results) => {
        if (error) {
            console.error('Error fetching mahasiswa by nama:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Mahasiswa not found' });
        }
        res.json(results);
    });
});

// GET /mahasiswa/prodi/:prodi (Spesifik berdasarkan Prodi)
router.get('/prodi/:prodi', (req, res) => {
    const { prodi } = req.params;
    db.query('SELECT * FROM mahasiswa WHERE prodi = ?', [prodi], (error, results) => {
        if (error) {
            console.error('Error fetching mahasiswa by prodi:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Mahasiswa not found' });
        }
        res.json(results);
    });
});

// GET /mahasiswa/:nim (Spesifik berdasarkan NIM)
router.get('/:nim', (req, res) => {
    const { nim } = req.params;
    db.query('SELECT * FROM mahasiswa WHERE nim = ?', [nim], (error, results) => {
        if (error) {
            console.error('Error fetching mahasiswa:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Mahasiswa not found' });
        }
        res.json(results[0]);
    });
});

// POST /mahasiswa
router.post('/', validasiMahasiswa,(req, res) => {
    const { nim, nama, prodi } = req.body || {};
    db.query(
        'INSERT INTO mahasiswa (nim, nama, prodi) VALUES (?, ?, ?)',
        [nim, nama, prodi],
        (error) => {
            if (error) {
                console.error('Error adding mahasiswa:', error);
                return res.status(500).json({ message: 'Internal server error' });
            }
            res.status(201).json({ message: 'Mahasiswa added successfully' });
        }
    );
});

// PUT /mahasiswa/:nim
router.put('/:nim', (req, res) => {
    const mahasiswaNim = req.params.nim;
    const { nama, nim, prodi } = req.body || {};
    const updatedNim = nim || mahasiswaNim;

    db.query(
        'UPDATE mahasiswa SET nama = ?, nim = ?, prodi = ? WHERE nim = ?',
        [nama, updatedNim, prodi, mahasiswaNim],
        (error, results) => {
            if (error) {
                console.error('Error updating mahasiswa:', error);
                return res.status(500).json({ message: 'Internal server error' });
            }
            if (results.affectedRows === 0) {
                return res.status(404).json({ message: 'Mahasiswa not found' });
            }
            res.json({ message: 'Updating mahasiswa successfully' });
        }
    );
});

// DELETE /mahasiswa/:nim
router.delete('/:nim', auth, (req, res) => {
    const mahasiswaNim = req.params.nim;
    db.query('DELETE FROM mahasiswa WHERE nim = ?', [mahasiswaNim], (error, results) => {
        if (error) {
            console.error('Error deleting mahasiswa:', error);
            return res.status(500).json({ message: 'Internal server error' });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Mahasiswa not found' });
        }
        res.json({ message: 'Mahasiswa deleted successfully' });
    });
});

module.exports = router;