import { Offer, OfferCategory } from '@shared/types/offer.js';
import { getOfferPayout } from './offer_payout_service.js';
import db from '../database/db.js';

const OFFER_SELECT_FIELDS = `
	o.id,
	o.title,
	o.description,
	o.created_at AS createdAt,
	o.updated_at AS updatedAt
`;

export const getAllOffers = (
	influencerId?: number
): Offer[] => {
	const offers = db.prepare(`
		SELECT ${OFFER_SELECT_FIELDS}
		FROM offers o
		ORDER BY o.created_at DESC
	`).all() as Offer[];

	for (const offer of offers) {
		populateOffer(offer, influencerId);
	}

	return offers;
}

export const getOfferById = (
	offerId: number,
	influencerId?: number
): Offer | null => {
	const offer = db.prepare(`
		SELECT ${OFFER_SELECT_FIELDS}
		FROM offers o
		WHERE o.id = ?
	`).get(offerId) as Offer | undefined;

	if (!offer) {
		return null;
	}

	populateOffer(offer, influencerId);
	
	return offer;
}

export const createOffer = (
	title: string,
	description: string,
	categories: string[]
): number => {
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

export const updateOffer = (
	offerId: number,
	title: string,
	description: string,
	categories: string[]
): void => {
	const transaction = db.transaction(() => {
		db.prepare(`
			UPDATE offers
			SET title = ?, description = ?, updated_at = datetime('now')
			WHERE id = ?
		`).run(title, description, offerId);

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

export const deleteOfferById = (
	offerId: number
): void => {
	db.prepare(`
		DELETE FROM offers
		WHERE id = ?
	`).run(offerId);
}

const populateOffer = (
	offer: Offer,
	influencerId?: number
): Offer => {
	const categories = getOfferCategories(offer.id);
	offer.categories = categories.map(c => c.name);

	const payout = getOfferPayout(offer.id, influencerId);
	if (payout === null) {
		throw new Error(`No payout found for offer with id ${offer.id}`);
	}

	offer.payout = payout;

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
		throw new Error(`Category with name "${categoryName}" does not exist`);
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

const getOfferCategories = (
	offerId: number
): { name: string }[] => {
	const categories = db.prepare(`
		SELECT c.name
		FROM offer_categories c
		JOIN offer_category_map oc ON oc.category_id = c.id
		WHERE oc.offer_id = ?
	`).all(offerId) as { name: string }[];

	return categories;
}

export const createOfferCategory = (
	name: string
): number => {
	const result = db.prepare(`
		INSERT INTO offer_categories (name)
		VALUES (?)
	`).run(name);

	return result.lastInsertRowid as number;
}