const express = require('express');
const pool = require('../db');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { cooperativeCode, cooperativeName, district, chairperson, pricePerKg, handlingFee } = req.body;

    if (!cooperativeCode || !cooperativeName || !district || !chairperson || !pricePerKg || !handlingFee) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    await pool.query(
      `INSERT INTO Cooperative
       (cooperativeCode, cooperativeName, district, chairperson, pricePerKg, handlingFee)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [cooperativeCode.toUpperCase(), cooperativeName, district, chairperson, pricePerKg, handlingFee]
    );

    res.status(201).json({ message: 'Cooperative added successfully' });
  } catch (error) {
    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ message: 'Cooperative code already exists' });
    }
    res.status(500).json({ message: 'Error adding cooperative', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const [cooperatives] = await pool.query('SELECT * FROM Cooperative ORDER BY cooperativeName');
    res.json(cooperatives);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cooperatives', error: error.message });
  }
});

module.exports = router;
