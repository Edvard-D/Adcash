import { Request, Response, NextFunction } from 'express';
import * as service from '../services/offer_payout_service.js';
import * as schemas from '../schemas/offer_payout_schemas.js';
import { ApiError } from '../../../utils/api_error.js';

export const getOfferPayout = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.getOfferPayoutSchema.safeParse({ params: req.params, query: req.query });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: offerId } = validation.data.params;
		const { influencerId } = validation.data.query;

		const payout = await service.getOfferPayout(offerId, influencerId);

		res.status(200).json({ payout: payout, message: 'Offer payout retrieved successfully' });
	} catch (error) {
		next(error);
	}
};

export const createOfferPayout = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.createOfferPayoutSchema.safeParse({ params: req.params, body: req.body });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: offerId } = validation.data.params;
		const { influencerId, cpaAmount, fixedAmount } = validation.data.body;
		const newPayoutId = await service.createOfferPayout(offerId, influencerId, cpaAmount, fixedAmount);

		res.status(201).json({ id: newPayoutId, message: 'Offer payout created successfully' });
	} catch (error) {
		next(error);
	}
};

export const updateOfferPayout = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.updateOfferPayoutSchema.safeParse({ params: req.params, body: req.body });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: payoutId } = validation.data.params;
		const { influencerId, cpaAmount, fixedAmount } = validation.data.body;
		await service.updateOfferPayout(payoutId, influencerId, cpaAmount, fixedAmount);

		res.status(200).json({ message: 'Offer payout updated successfully' });
	} catch (error) {
		next(error);
	}
};

export const deleteOfferPayout = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.deleteOfferPayoutSchema.safeParse({ params: req.params });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: payoutId } = validation.data.params;
		await service.deleteOfferPayout(payoutId);

		res.status(204).send();
	} catch (error) {
		next(error);
	}
};

export const createOfferPayoutOverride = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.createOfferPayoutOverrideSchema.safeParse({ params: req.params, body: req.body });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: offerPayoutId } = validation.data.params;
		const { countryCode, cpaAmount } = validation.data.body;
		const newOverrideId = await service.createOfferPayoutOverride(offerPayoutId, countryCode, cpaAmount);

		res.status(201).json({ id: newOverrideId, message: 'Offer payout override created successfully' });
	} catch (error) {
		next(error);
	}
};

export const updateOfferPayoutOverride = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.updateOfferPayoutOverrideSchema.safeParse({ params: req.params, body: req.body });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: overrideId } = validation.data.params;
		const { countryCode, cpaAmount } = validation.data.body;
		await service.updateOfferPayoutOverride(overrideId, countryCode, cpaAmount);

		res.status(200).json({ message: 'Offer payout override updated successfully' });
	} catch (error) {
		next(error);
	}
};

export const deleteOfferPayoutOverride = async (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.deleteOfferPayoutOverrideSchema.safeParse({ params: req.params });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: overrideId } = validation.data.params;
		await service.deleteOfferPayoutOverride(overrideId);

		res.status(204).send();
	} catch (error) {
		next(error);
	}
};