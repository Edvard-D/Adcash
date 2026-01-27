import { OfferPayout } from '@shared/types/offer.js';
import db from '../../../database/db.js';
import { ApiError } from '../../../utils/api_error.js';

export const getOfferPayout = async (
	offerId: number,
	influencerId?: number
): Promise<OfferPayout> => {
	const allPayouts = db.prepare(`
		SELECT
			op.id,
			op.influencer_id AS influencerId,
			op.cpa_amount AS cpaAmount,
			op.fixed_amount AS fixedAmount,
			op.created_at AS createdAt,
			op.updated_at AS updatedAt
		FROM offer_payouts op
		WHERE op.offer_id = ?
		AND (op.influencer_id IS NULL OR op.influencer_id = ?)
	`).all(offerId, influencerId ?? null) as OfferPayout[];

	if (allPayouts.length === 0) {
		throw new ApiError(404, `No payouts found for offer id ${offerId}`);
	}

	const selectedPayout = await selectPayout(influencerId, allPayouts);
	if (!selectedPayout) {
		throw new ApiError(404, `No payouts found for offer id ${offerId} and influencer id ${influencerId}`);
	}

	if (selectedPayout.influencerId === null) {
		await enrichPayoutWithOverrides(selectedPayout);
	}

	return selectedPayout;
}

const selectPayout = async (
	influencerId: number | undefined,
	allPayouts: OfferPayout[]
) : Promise<OfferPayout | undefined> => {
	const influencerSpecific = allPayouts.find(p => influencerId !== undefined && p.influencerId === influencerId);
	const globalPayout = allPayouts.find(p => p.influencerId === null);
	
	return influencerSpecific || globalPayout;
};

const enrichPayoutWithOverrides = async (
	payout: OfferPayout
): Promise<OfferPayout> => {
	const overrides = await getOfferPayoutOverrides(payout.id);
	payout.overrides = overrides;

	return payout;
}; 

export const createOfferPayout = async (
	offerId: number,
	influencerId: number | null,
	cpaAmount: number,
	fixedAmount: number
): Promise<number> => {
	const result = db.prepare(`
		INSERT INTO offer_payouts (offer_id, influencer_id, cpa_amount, fixed_amount, created_at, updated_at)
		VALUES (?, ?, ?, ?, datetime('now'), datetime('now'))
	`).run(offerId, influencerId, cpaAmount, fixedAmount);

	return result.lastInsertRowid as number;
}

export const updateOfferPayout = async (
	payoutId: number,
	influencerId: number | null,
	cpaAmount: number,
	fixedAmount: number
): Promise<void> => {
	const result = db.prepare(`
		UPDATE offer_payouts
		SET influencer_id = ?, cpa_amount = ?, fixed_amount = ?, updated_at = datetime('now')
		WHERE id = ?
	`).run(influencerId, cpaAmount, fixedAmount, payoutId);

	if (result.changes === 0) {
		throw new ApiError(404, `Offer payout with id ${payoutId} does not exist`);
	}
}

export const deleteOfferPayout = async (
	payoutId: number
): Promise<void> => {
	db.prepare(`
		DELETE FROM offer_payouts
		WHERE id = ?
	`).run(payoutId);
}

const getOfferPayoutOverrides = async (
	offerPayoutId: number
): Promise<OfferPayout['overrides']> => {
	const overrides = db.prepare(`
		SELECT
			opo.id,
			opo.country_code AS countryCode,
			opo.cpa_amount AS cpaAmount,
			opo.created_at AS createdAt,
			opo.updated_at AS updatedAt
		FROM offer_payout_overrides opo
		WHERE opo.offer_payout_id = ?
	`).all(offerPayoutId) as OfferPayout['overrides'];

	return overrides;
}

export const createOfferPayoutOverride = async (
	offerPayoutId: number,
	countryCode: string,
	cpaAmount: number
): Promise<number> => {
	const result = db.prepare(`
		INSERT INTO offer_payout_overrides (offer_payout_id, country_code, cpa_amount, created_at, updated_at)
		VALUES (?, ?, ?, datetime('now'), datetime('now'))
	`).run(offerPayoutId, countryCode, cpaAmount);

	return result.lastInsertRowid as number;
}

export const updateOfferPayoutOverride = async (
	overrideId: number,
	countryCode: string,
	cpaAmount: number
): Promise<void> => {
	const result = db.prepare(`
		UPDATE offer_payout_overrides
		SET country_code = ?, cpa_amount = ?, updated_at = datetime('now')
		WHERE id = ?
	`).run(countryCode, cpaAmount, overrideId);

	if (result.changes === 0) {
		throw new ApiError(404, `Offer payout override with id ${overrideId} does not exist`);
	}
}

export const deleteOfferPayoutOverride = async (
	overrideId: number
): Promise<void> => {
	db.prepare(`
		DELETE FROM offer_payout_overrides
		WHERE id = ?
	`).run(overrideId);
}