import { Request, Response, NextFunction } from 'express';
import * as service from '../services/offer_payout_service.js';
import * as schemas from '../schemas/offer_payout_schemas.js';
import { ApiError } from '../../../utils/api_error.js';

export const getOfferPayout = (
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

		const payout = service.getOfferPayout(offerId, influencerId);

		res.status(200).json({ payout: payout, message: 'Offer payout retrieved successfully' });
	} catch (error) {
		next(error);
	}
};

export const createOfferPayout = (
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
		const newPayoutId = service.createOfferPayout(offerId, influencerId, cpaAmount, fixedAmount);

		res.status(201).json({ id: newPayoutId, message: 'Offer payout created successfully' });
	} catch (error) {
		next(error);
	}
};

export const updateOfferPayout = (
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
		service.updateOfferPayout(payoutId, influencerId, cpaAmount, fixedAmount);

		res.status(200).json({ message: 'Offer payout updated successfully' });
	} catch (error) {
		next(error);
	}
};

export const deleteOfferPayout = (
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
		service.deleteOfferPayout(payoutId);

		res.status(204).send();
	} catch (error) {
		next(error);
	}
};

export const createOfferPayoutOverride = (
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
		const newOverrideId = service.createOfferPayoutOverride(offerPayoutId, countryCode, cpaAmount);

		res.status(201).json({ id: newOverrideId, message: 'Offer payout override created successfully' });
	} catch (error) {
		next(error);
	}
};

export const updateOfferPayoutOverride = (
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
		service.updateOfferPayoutOverride(overrideId, countryCode, cpaAmount);

		res.status(200).json({ message: 'Offer payout override updated successfully' });
	} catch (error) {
		next(error);
	}
};

export const deleteOfferPayoutOverride = (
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
		service.deleteOfferPayoutOverride(overrideId);

		res.status(204).send();
	} catch (error) {
		next(error);
	}
};