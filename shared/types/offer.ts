export interface Offer {
	id: number;
	title: string;
	description: string;
	createdAt: string;
	updatedAt: string;
	categories: string[];
	payout: OfferPayout | null;
}

export interface OfferCategory {
	id: number;
	name: string;
}

export interface OfferPayout {
	id: number;
	influencerId: number | null;
	cpaAmount: number;
	fixedAmount: number;
	createdAt: string;
	updatedAt: string;
	overrides: OfferPayoutOverride[];
}

export interface OfferPayoutOverride {
	id: number;
	countryCode: string;
	cpaAmount: number;
	createdAt: string;
	updatedAt: string;
}