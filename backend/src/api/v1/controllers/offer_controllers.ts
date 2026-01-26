import { Request, Response, NextFunction } from 'express';
import * as service from '../services/offer_service.js';
import * as schemas from '../schemas/offer_schemas.js';
import { ApiError } from '../../../utils/api_error.js';

export const getOffers = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.getAllOffersSchema.safeParse({ query: req.query });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { influencerId, limit, offset } = validation.data.query;
		const { offers, offersCount } = service.getAllOffers(influencerId, limit, offset);

		res.status(200).json({ offers: offers, offersCount: offersCount, message: 'Offers retrieved successfully' });
	} catch (error) {
		next(error);
	}
};

export const getOffer = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.getOfferSchema.safeParse({ params: req.params, query: req.query });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { id: offerId } = validation.data.params;
		const { influencerId } = validation.data.query;
		const offer = service.getOfferById(offerId, influencerId);

		res.status(200).json({ offer: offer, message: 'Offer retrieved successfully' });
	} catch (error) {
		next(error);
	}
};

export const createOffer = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.createOfferSchema.safeParse({ body: req.body });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}

		const { title, description, categories } = validation.data.body;
		const newOfferId = service.createOffer(title, description, categories);

		res.status(201).json({ id: newOfferId, message: 'Offer created successfully' });
	} catch (error) {
		next(error);
	}
};

export const updateOffer = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.updateOfferSchema.safeParse({ params: req.params, body: req.body });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}
		
		const { id: offerId } = validation.data.params;
		const { title, description, categories } = validation.data.body;
		service.updateOffer(offerId, title, description, categories);

		res.status(200).json({ message: 'Offer updated successfully' });
	} catch (error) {
		next(error);
	}
};

export const deleteOffer = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const validation = schemas.deleteOfferSchema.safeParse({ params: req.params });
		if (!validation.success) {
			throw new ApiError(400, 'Validation Error', validation.error.issues);
		}
		
		const { id: offerId } = validation.data.params;
		service.deleteOfferById(offerId);

		res.status(204).send();
	} catch (error) {
		next(error);
	}
};