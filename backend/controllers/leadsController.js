const pool = require('../config/db');

const validStatuses = ['Interested', 'Not Interested', 'Converted'];

exports.getLeads = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM leads ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching leads:', error);
    res.status(500).json({ error: 'Could not fetch leads' });
  }
};

exports.createLead = async (req, res) => {
  const { name, phone, source } = req.body;

  if (!name || !phone || !source) {
    return res.status(400).json({ error: 'Name, phone, and source are required' });
  }

  try {
    const query = 'INSERT INTO leads (name, phone, source) VALUES ($1, $2, $3) RETURNING *';
    const values = [name.trim(), phone.trim(), source.trim()];
    const result = await pool.query(query, values);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ error: 'Could not create lead' });
  }
};

exports.updateLeadStatus = async (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  if (!status || !validStatuses.includes(status)) {
    return res.status(400).json({ error: 'Invalid status value' });
  }

  try {
    const query = 'UPDATE leads SET status = $1 WHERE id = $2 RETURNING *';
    const values = [status, id];
    const result = await pool.query(query, values);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ error: 'Could not update lead' });
  }
};

exports.deleteLead = async (req, res) => {
  const { id } = req.params;

  try {
    const result = await pool.query('DELETE FROM leads WHERE id = $1 RETURNING *', [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: 'Lead not found' });
    }
    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    console.error('Error deleting lead:', error);
    res.status(500).json({ error: 'Could not delete lead' });
  }
};
