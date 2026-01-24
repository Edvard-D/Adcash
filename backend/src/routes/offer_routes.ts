import { Router, Request, Response } from 'express';
import {
	getAllOffers,
	getOfferById,
	createOffer,
	updateOffer,
	deleteOfferById
} from '../services/offer_service.js';
import {
	getAllOffersSchema,
	getOfferSchema,
	createOfferSchema,
	updateOfferSchema,
	deleteOfferSchema
} from 'src/schemas/offer_schema.js';
import offerPayoutRoutes from './offer_payout_routes.js';

const router = Router();
router.use('/', offerPayoutRoutes);

router.get('/', (
	req: Request,
	res: Response
) => {
	const validation = getAllOffersSchema.safeParse({ query: req.query });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { influencerId } = validation.data.query;
	const offers = getAllOffers(influencerId);

	res.status(200).json(offers);
});

router.get('/:id', (
	req: Request,
	res: Response
) => {
	const validation = getOfferSchema.safeParse({ params: req.params, query: req.query });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: offerId } = validation.data.params;
	const { influencerId } = validation.data.query;
	
	const offer = getOfferById(offerId, influencerId);
	if (!offer) {
		return res.status(404).json({ message: 'Offer not found' });
	}

	res.status(200).json(offer);
});

router.post('/', (
	req: Request,
	res: Response
) => {
	const validation = createOfferSchema.safeParse({ body: req.body });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { title, description, categories } = validation.data.body;
	const newOfferId = createOffer(title, description, categories);

	res.status(201).json({ id: newOfferId });
});

router.put('/:id', (
	req: Request,
	res: Response
) => {
	const validation = updateOfferSchema.safeParse({ params: req.params, body: req.body });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}
	
	const { id: offerId } = validation.data.params;
	const { title, description, categories } = validation.data.body;
	updateOffer(offerId, title, description, categories);

	res.status(200).json({ message: 'Offer updated successfully' });
});

router.delete('/:id', (
	req: Request,
	res: Response
) => {
	const validation = deleteOfferSchema.safeParse({ params: req.params });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}
	
	const { id: offerId } = validation.data.params;
	deleteOfferById(offerId);

	res.status(204).send();
});

export default router;