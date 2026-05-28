const request = require('supertest');

jest.mock('../config/db', () => ({
  query: jest.fn(),
}));

const app = require('../app');
const pool = require('../config/db');

const sampleLead = {
  id: 1,
  name: 'Test Lead',
  phone: '+1234567890',
  source: 'Call',
  status: 'Interested',
  created_at: new Date().toISOString(),
};

describe('Lead API Endpoints', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('POST /api/leads', () => {
    it('creates a new lead successfully', async () => {
      pool.query.mockResolvedValueOnce({ rows: [sampleLead] });

      const response = await request(app)
        .post('/api/leads')
        .send({ name: sampleLead.name, phone: sampleLead.phone, source: sampleLead.source });

      expect(response.status).toBe(201);
      expect(response.body).toMatchObject({
        id: sampleLead.id,
        name: sampleLead.name,
        phone: sampleLead.phone,
        source: sampleLead.source,
      });
      expect(pool.query).toHaveBeenCalledWith(
        'INSERT INTO leads (name, phone, source) VALUES ($1, $2, $3) RETURNING *',
        [sampleLead.name, sampleLead.phone, sampleLead.source]
      );
    });

    it('returns 400 when required fields are missing', async () => {
      const response = await request(app).post('/api/leads').send({ name: 'Only Name' });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Name, phone, and source are required' });
      expect(pool.query).not.toHaveBeenCalled();
    });
  });

  describe('GET /api/leads', () => {
    it('returns all leads', async () => {
      pool.query.mockResolvedValueOnce({ rows: [sampleLead] });
      const response = await request(app).get('/api/leads');

      expect(response.status).toBe(200);
      expect(response.body).toEqual([sampleLead]);
      expect(pool.query).toHaveBeenCalledWith('SELECT * FROM leads ORDER BY created_at DESC');
    });
  });

  describe('PUT /api/leads/:id', () => {
    it('updates lead status successfully', async () => {
      const updatedLead = { ...sampleLead, status: 'Converted' };
      pool.query.mockResolvedValueOnce({ rowCount: 1, rows: [updatedLead] });

      const response = await request(app)
        .put(`/api/leads/${sampleLead.id}`)
        .send({ status: 'Converted' });

      expect(response.status).toBe(200);
      expect(response.body).toEqual(updatedLead);
      expect(pool.query).toHaveBeenCalledWith('UPDATE leads SET status = $1 WHERE id = $2 RETURNING *', [
        'Converted',
        `${sampleLead.id}`,
      ]);
    });

    it('returns 400 for invalid status', async () => {
      const response = await request(app).put(`/api/leads/${sampleLead.id}`).send({ status: 'Unknown' });

      expect(response.status).toBe(400);
      expect(response.body).toEqual({ error: 'Invalid status value' });
      expect(pool.query).not.toHaveBeenCalled();
    });

    it('returns 404 when lead does not exist', async () => {
      pool.query.mockResolvedValueOnce({ rowCount: 0, rows: [] });
      const response = await request(app)
        .put('/api/leads/999')
        .send({ status: 'Converted' });

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Lead not found' });
    });
  });

  describe('DELETE /api/leads/:id', () => {
    it('removes a lead successfully', async () => {
      pool.query.mockResolvedValueOnce({ rowCount: 1, rows: [sampleLead] });
      const response = await request(app).delete(`/api/leads/${sampleLead.id}`);

      expect(response.status).toBe(200);
      expect(response.body).toEqual({ message: 'Lead deleted successfully' });
      expect(pool.query).toHaveBeenCalledWith('DELETE FROM leads WHERE id = $1 RETURNING *', [
        `${sampleLead.id}`,
      ]);
    });

    it('returns 404 when trying to delete a missing lead', async () => {
      pool.query.mockResolvedValueOnce({ rowCount: 0, rows: [] });
      const response = await request(app).delete('/api/leads/999');

      expect(response.status).toBe(404);
      expect(response.body).toEqual({ error: 'Lead not found' });
    });
  });
});
