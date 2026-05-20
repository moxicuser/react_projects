const express = require('express');
const pool = require('../db');

const router = express.Router();

const deliverySelect = `
  SELECT d.deliveryID, d.cropType, d.weightKg, d.pricePerKg, d.totalAmount, d.deliveryDate,
         d.farmerID, d.cooperativeCode,
         f.firstName, f.lastName, f.telephone,
         c.cooperativeName, c.handlingFee
  FROM Delivery d
  JOIN Farmer f ON d.farmerID = f.farmerID
  JOIN Cooperative c ON d.cooperativeCode = c.cooperativeCode
`;

router.post('/', async (req, res) => {
  try {
    const { farmerID, cooperativeCode, cropType, weightKg, pricePerKg, deliveryDate } = req.body;

    if (!farmerID || !cooperativeCode || !cropType || !weightKg || !pricePerKg || !deliveryDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const totalAmount = Number(weightKg) * Number(pricePerKg);
    const [result] = await pool.query(
      `INSERT INTO Delivery
       (farmerID, cooperativeCode, cropType, weightKg, pricePerKg, totalAmount, deliveryDate)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [farmerID, cooperativeCode, cropType, weightKg, pricePerKg, totalAmount, deliveryDate]
    );

    res.status(201).json({ message: 'Delivery recorded successfully', deliveryID: result.insertId, totalAmount });
  } catch (error) {
    res.status(500).json({ message: 'Error recording delivery', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const [deliveries] = await pool.query(`${deliverySelect} ORDER BY d.deliveryDate DESC, d.deliveryID DESC`);
    res.json(deliveries);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching deliveries', error: error.message });
  }
});

router.get('/report/monthly', async (req, res) => {
  try {
    const { month } = req.query;
    const values = [];
    let where = '';

    if (month) {
      where = 'WHERE DATE_FORMAT(d.deliveryDate, "%Y-%m") = ?';
      values.push(month);
    }

    const [rows] = await pool.query(
      `SELECT f.firstName, f.lastName, d.cropType,
              SUM(d.weightKg) AS totalWeight,
              SUM(d.totalAmount) AS totalAmount,
              d.deliveryDate
       FROM Delivery d
       JOIN Farmer f ON d.farmerID = f.farmerID
       ${where}
       GROUP BY f.farmerID, f.firstName, f.lastName, d.cropType, d.deliveryDate
       ORDER BY d.deliveryDate DESC, f.firstName ASC`,
      values
    );

    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Error generating report', error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`${deliverySelect} WHERE d.deliveryID = ?`, [req.params.id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Delivery not found' });
    }
    res.json(rows[0]);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching delivery', error: error.message });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const { farmerID, cooperativeCode, cropType, weightKg, pricePerKg, deliveryDate } = req.body;

    if (!farmerID || !cooperativeCode || !cropType || !weightKg || !pricePerKg || !deliveryDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const totalAmount = Number(weightKg) * Number(pricePerKg);
    const [result] = await pool.query(
      `UPDATE Delivery
       SET farmerID = ?, cooperativeCode = ?, cropType = ?, weightKg = ?,
           pricePerKg = ?, totalAmount = ?, deliveryDate = ?
       WHERE deliveryID = ?`,
      [farmerID, cooperativeCode, cropType, weightKg, pricePerKg, totalAmount, deliveryDate, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Delivery not found' });
    }

    res.json({ message: 'Delivery updated successfully', totalAmount });
  } catch (error) {
    res.status(500).json({ message: 'Error updating delivery', error: error.message });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM Delivery WHERE deliveryID = ?', [req.params.id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Delivery not found' });
    }

    res.json({ message: 'Delivery deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting delivery', error: error.message });
  }
});

module.exports = router;
