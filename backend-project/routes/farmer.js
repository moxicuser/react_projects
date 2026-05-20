const express = require('express');
const pool = require('../db');

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, telephone, village, membershipDate, cooperativeCode } = req.body;

    if (!firstName || !lastName || !telephone || !village || !membershipDate || !cooperativeCode) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const [result] = await pool.query(
      `INSERT INTO Farmer (firstName, lastName, telephone, village, membershipDate, cooperativeCode)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [firstName, lastName, telephone, village, membershipDate, cooperativeCode]
    );

    res.status(201).json({
      message: 'Farmer added successfully',
      farmer: { farmerID: result.insertId, firstName, lastName, telephone, village, membershipDate, cooperativeCode },
    });
  } catch (error) {
    res.status(500).json({ message: 'Error adding farmer', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const [farmers] = await pool.query(
      `SELECT f.*, c.cooperativeName
       FROM Farmer f
       JOIN Cooperative c ON f.cooperativeCode = c.cooperativeCode
       ORDER BY f.farmerID DESC`
    );
    res.json(farmers);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching farmers', error: error.message });
  }
});

module.exports = router;
