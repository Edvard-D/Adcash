import { z } from 'zod';

const paramsWithId = z.object({
	id: z.string().transform(Number).refine((n) => !isNaN(n), {
		message: '\"id\" must be a valid number',
	}),
});

const queryWithInfluencerId = z.object({
	influencerId: z.string().transform(Number).refine((n) => !isNaN(n), {
		message: '\"influencerId\" must be a valid number',
	}),
});

export const getOfferPayoutSchema = z.object({
	params: paramsWithId,
	query: queryWithInfluencerId,
});

export const createOfferPayoutSchema = z.object({
	params: paramsWithId,
	body: z.object({
		influencerId: z.number().nullable(),
		cpaAmount: z.number(),
		fixedAmount: z.number(),
	}),
});

export const updateOfferPayoutSchema = z.object({
	params: paramsWithId,
	body: z.object({
		influencerId: z.number().nullable(),
		cpaAmount: z.number(),
		fixedAmount: z.number(),
	}),
});

export const deleteOfferPayoutSchema = z.object({
	params: paramsWithId,
});

export const createOfferPayoutOverrideSchema = z.object({
	params: paramsWithId,
	body: z.object({
		countryCode: z.string().length(2),
		cpaAmount: z.number(),
	}),
});

export const updateOfferPayoutOverrideSchema = z.object({
	params: paramsWithId,
	body: z.object({
		countryCode: z.string().length(2),
		cpaAmount: z.number(),
	}),
});

export const deleteOfferPayoutOverrideSchema = z.object({
	params: paramsWithId,
});