import request from 'supertest';
import app from '../src/index.js';

describe('POST /api/v1/offers/categories', () => {
	it('should create a new offer category with valid data', async () => {
		const categoryName = `category_${Date.now()}`;
		const body = { name: categoryName };

		const response = await request(app)
			.post('/api/v1/offers/categories')
			.send(body)
			.set('Accept', 'application/json')
			.set('Content-Type', 'application/json');

		expect(response.status).toBe(201);
		expect(response.body).toHaveProperty('id');
		expect(response.body).toHaveProperty('message', 'Offer category created successfully');
	});
});