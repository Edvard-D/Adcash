import { Offer, OfferCategory } from '@shared/types/offer.js';
import { getOfferPayout } from './offer_payout_service.js';
import db from '../../../database/db.js';
import { ApiError } from '../../../utils/api_error.js';

const OFFER_SELECT_FIELDS = `
	o.id,
	o.title,
	o.description,
	o.created_at AS createdAt,
	o.updated_at AS updatedAt
`;

export const getOffers = async (
	influencerId?: number,
	limit: number = 100,
	offset: number = 0
): Promise<{ offers: Offer[], offersCount: number }> => {
	const offersCount = (db.prepare(`
		SELECT COUNT(*) AS count
		FROM offers
	`).get() as { count: number}).count;

	const offers = db.prepare(`
		SELECT ${OFFER_SELECT_FIELDS}
		FROM offers o
		ORDER BY o.created_at DESC
		LIMIT ? OFFSET ?
	`).all(limit, offset) as Offer[];

	for (const offer of offers) {
		await enrichOffer(offer, influencerId);
	}

	return { offers, offersCount };
}

export const getOfferById = async (
	offerId: number,
	influencerId?: number
): Promise<Offer | null> => {
	const offer = db.prepare(`
		SELECT ${OFFER_SELECT_FIELDS}
		FROM offers o
		WHERE o.id = ?
	`).get(offerId) as Offer | undefined;

	if (!offer) {
		throw new ApiError(404, `Offer with id ${offerId} does not exist`);
	}

	await enrichOffer(offer, influencerId);
	
	return offer;
}

export const createOffer = async (
	title: string,
	description: string,
	categories: string[]
): Promise<number> => {
	const transaction = db.transaction(() => {
		const result = db.prepare(`
			INSERT INTO offers (title, description, created_at, updated_at)
			VALUES (?, ?, datetime('now'), datetime('now'))
		`).run(title, description);

		const offerId = result.lastInsertRowid as number;

		for (const categoryName of categories) {
			addCategoryToOfferByName(offerId, categoryName);
		}

		return offerId;
	});

	return transaction();
}

export const updateOffer = async (
	offerId: number,
	title: string,
	description: string,
	categories: string[]
): Promise<void> => {
	const transaction = db.transaction(() => {
		const result = db.prepare(`
			UPDATE offers
			SET title = ?, description = ?, updated_at = datetime('now')
			WHERE id = ?
		`).run(title, description, offerId);

		if (result.changes === 0) {
			throw new ApiError(404, `Offer with id ${offerId} does not exist`);
		}

		db.prepare(`
			DELETE FROM offer_category_map
			WHERE offer_id = ?
		`).run(offerId);

		for (const categoryName of categories) {
			addCategoryToOfferByName(offerId, categoryName);
		}
	});

	return transaction();
}

export const deleteOfferById = async (
	offerId: number
): Promise<void> => {
	db.prepare(`
		DELETE FROM offers
		WHERE id = ?
	`).run(offerId);
}

const enrichOffer = async (
	offer: Offer,
	influencerId?: number
): Promise<Offer> => {
	const categories = await getOfferCategoryNamesForOffer(offer.id);
	offer.categories = categories.map(c => c.name);

	try {
		const payout = await getOfferPayout(offer.id, influencerId);
		offer.payout = payout;
	} catch (error) {
		if (!(error instanceof ApiError && error.statusCode === 404)) {
			throw error;
		}
		
		offer.payout = null;
	}

	return offer;
}

const addCategoryToOfferByName = (
	offerId: number,
	categoryName: string
): void => {
	const category = db.prepare(`
		SELECT id
		FROM offer_categories
		WHERE name = ?
	`).get(categoryName) as OfferCategory | undefined;

	if (!category) {
		throw new ApiError(404, `Category with name "${categoryName}" does not exist`);
	}

	addCategoryToOfferById(offerId, category.id);
}

const addCategoryToOfferById = (
	offerId: number,
	categoryId: number
): void => {
	db.prepare(`
		INSERT INTO offer_category_map (offer_id, category_id)
		VALUES (?, ?)
	`).run(offerId, categoryId);
}

export const getOfferCategories = async (
): Promise<OfferCategory[]> => {
	const categories = db.prepare(`
		SELECT id, name
		FROM offer_categories
		ORDER BY name ASC
	`).all() as OfferCategory[];

	return categories;
}

const getOfferCategoryNamesForOffer = async (
	offerId: number
): Promise<{ name: string }[]> => {
	const categories = db.prepare(`
		SELECT c.name
		FROM offer_categories c
		JOIN offer_category_map oc ON oc.category_id = c.id
		WHERE oc.offer_id = ?
	`).all(offerId) as { name: string }[];

	if (categories.length === 0) {
		throw new ApiError(404, `No categories found for offer id ${offerId}`);
	}

	return categories;
}

export const createOfferCategory = async (
	name: string
): Promise<number> => {
	const result = db.prepare(`
		INSERT INTO offer_categories (name)
		VALUES (?)
	`).run(name);

	return result.lastInsertRowid as number;
}