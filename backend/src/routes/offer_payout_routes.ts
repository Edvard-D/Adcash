import { Router, Request, Response } from 'express';
import {
	getOfferPayout,
	createOfferPayout,
	updateOfferPayout,
	deleteOfferPayoutById,
	createOfferPayoutOverride,
	updateOfferPayoutOverride,
	deleteOfferPayoutOverrideById
} from '../services/offer_payout_service.js';
import {
	getOfferPayoutSchema,
	createOfferPayoutSchema,
	updateOfferPayoutSchema,
	deleteOfferPayoutSchema,
	createOfferPayoutOverrideSchema,
	updateOfferPayoutOverrideSchema,
	deleteOfferPayoutOverrideSchema
} from 'src/schemas/offer_payout_schema.js';

const router = Router();

router.get('/:id/payouts', (
	req: Request,
	res: Response
) => {
	const validation = getOfferPayoutSchema.safeParse({ params: req.params, query: req.query });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: offerId } = validation.data.params;
	const { influencerId } = validation.data.query;
	const payouts = getOfferPayout(offerId, influencerId);

	res.status(200).json(payouts);
});

router.post('/:id/payouts', (
	req: Request,
	res: Response
) => {
	const validation = createOfferPayoutSchema.safeParse({ params: req.params, body: req.body });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: offerId } = validation.data.params;
	const { influencerId, cpaAmount, fixedAmount } = validation.data.body;
	const newPayoutId = createOfferPayout(offerId, influencerId, cpaAmount, fixedAmount);

	res.status(201).json({ id: newPayoutId });
});

router.put('/payouts/:id', (
	req: Request,
	res: Response
) => {
	const validation = updateOfferPayoutSchema.safeParse({ params: req.params, body: req.body });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: payoutId } = validation.data.params;
	const { influencerId, cpaAmount, fixedAmount } = validation.data.body;
	updateOfferPayout(payoutId, influencerId, cpaAmount, fixedAmount);

	res.status(200).json({ message: 'Offer payout updated successfully' });
});

router.delete('/payouts/:id', (
	req: Request,
	res: Response
) => {
	const validation = deleteOfferPayoutSchema.safeParse({ params: req.params });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: payoutId } = validation.data.params;
	deleteOfferPayoutById(payoutId);

	res.status(204).send();
});

router.post('/payouts/:id/overrides', (
	req: Request,
	res: Response
) => {
	const validation = createOfferPayoutOverrideSchema.safeParse({ params: req.params, body: req.body });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: offerPayoutId } = validation.data.params;
	const { countryCode, cpaAmount } = validation.data.body;
	const newOverrideId = createOfferPayoutOverride(offerPayoutId, countryCode, cpaAmount);

	res.status(201).json({ id: newOverrideId });
});

router.put('/payouts/overrides/:id', (
	req: Request,
	res: Response
) => {
	const validation = updateOfferPayoutOverrideSchema.safeParse({ params: req.params, body: req.body });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: overrideId } = validation.data.params;
	const { countryCode, cpaAmount } = validation.data.body;
	updateOfferPayoutOverride(overrideId, countryCode, cpaAmount);

	res.status(200).json({ message: 'Offer payout override updated successfully' });
});

router.delete('/payouts/overrides/:id', (
	req: Request,
	res: Response
) => {
	const validation = deleteOfferPayoutOverrideSchema.safeParse({ params: req.params });
	if (!validation.success) {
		return res.status(400).json({ errors: validation.error.issues });
	}

	const { id: overrideId } = validation.data.params;
	deleteOfferPayoutOverrideById(overrideId);

	res.status(200).json({ message: 'Offer payout override deleted successfully' });
});

export default router;