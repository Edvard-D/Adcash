import request from 'supertest';
import app from '../src/index';

describe('POST /api/v1/offers', () => {
	it('should create a new offer with valid data', async () => {
		const newOffer = {
			title: 'New Offer',
			description: 'This is a description of the new offer.',
			categories: ['category1', 'category2']
		};

		const response = await request(app)
			.post('/api/v1/offers')
			.send(newOffer)
			.set('Accept', 'application/json');

		expect(response.status).toBe(201);
		expect(response.body).toHaveProperty('id');
		expect(response.body).toHaveProperty('message', 'Offer created successfully');
	});
});