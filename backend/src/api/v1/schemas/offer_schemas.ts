import { z } from 'zod';

const paramsWithOfferId = z.object({
	id: z.string().transform(Number).refine((n) => !isNaN(n), {
		message: '\"id\" must be a valid number',
	}),
});

const queryWithInfluencerId = z.object({
	influencerId: z.string().transform(Number).refine((n) => !isNaN(n), {
		message: '\"influencerId\" must be a valid number',
	}),
});

const createOfferBodySchema = z.object({
	title: z.string().min(1, { message: '\"title\" is required' }),
	description: z.string().min(1, { message: '\"description\" is required' }),
	categories: z.array(z.string()).min(1, { message: 'At least one category is required' }),
});

export const getAllOffersSchema = z.object({
	query: queryWithInfluencerId.extend({
		limit: z.string().transform(Number).refine((n) => !isNaN(n), {
			message: '\"limit\" must be a valid number',
		}).optional(),
		offset: z.string().transform(Number).refine((n) => !isNaN(n), {
			message: '\"offset\" must be a valid number',
		}).optional(),
	}),
});

export const getOfferSchema = z.object({
	params: paramsWithOfferId,
	query: queryWithInfluencerId,
});

export const createOfferSchema = z.object({
	body: createOfferBodySchema,
});

export const updateOfferSchema = z.object({
	params: paramsWithOfferId,
	body: createOfferBodySchema,
});

export const deleteOfferSchema = z.object({
	params: paramsWithOfferId,
});

export const createOfferCategorySchema = z.object({
	body: z.object({
		name: z.string().min(1, { message: '\"name\" is required' }),
	}),
});