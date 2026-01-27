import { createInfluencer } from "src/api/v1/services/influencer_service.js";
import { createOffer, createOfferCategory } from "src/api/v1/services/offer_service.js";
import { createOfferPayout, createOfferPayoutOverride } from "src/api/v1/services/offer_payout_service.js";
import db from "./db.js";

const countryCodes = [
	'US',
	'DE',
	'EE',
	'FR',
	'GB',
	'CA',
];

const offerCategories = [
	'Gaming',
	'Tech',
	'Health',
	'Nutrition',
	'Fashion',
	'Finance',
];

const NUM_OFFERS = 36;

const offerTitles: Record<number, string> = {
	0: 'Super Gaming Gear',
	1: 'Tech Innovations 2026',
	2: 'Healthy Living Essentials',
	3: 'Nutrition Boosters',
	4: 'Fashion Forward',
	5: 'Financial Freedom Tools',
	6: 'Ultimate Gaming Setup',
	7: 'Next-Gen Tech Gadgets',
	8: 'Wellness and Health',
	9: 'Smart Nutrition Choices',
	10: 'Trendy Fashion Picks',
	11: 'Personal Finance Management',
	12: 'Gaming Accessories Galore',
	13: 'Cutting-Edge Tech',
	14: 'Health Supplements',
	15: 'Nutrition for Athletes',
	16: 'Fashion Must-Haves',
	17: 'Investment Strategies',
	18: 'Pro Gaming Equipment',
	19: 'Tech for Everyday Life',
	20: 'Holistic Health Products',
	21: 'Nutrition Plans',
	22: 'Fashion Trends 2026',
	23: 'Budgeting Tools',
	24: 'Esports Essentials',
	25: 'Innovative Tech Solutions',
	26: 'Health and Wellness Kits',
	27: 'Nutrition on the Go',
	28: 'Stylish Apparel',
	29: 'Wealth Building Resources',
	30: 'Gaming Laptops',
	31: 'Smart Home Tech',
	32: 'Health Monitoring Devices',
	33: 'Nutrition Supplements',
	34: 'Designer Fashion',
	35: 'Financial Planning Services',
};

const offerDescriptions: Record<number, string> = {
	0: 'Discover the latest in gaming gear to elevate your experience.',
	1: 'Explore cutting-edge technology innovations for 2026.',
	2: 'Embrace a healthier lifestyle with our essential products.',
	3: 'Boost your nutrition with our top-rated supplements.',
	4: 'Stay ahead in fashion with our trendy collections.',
	5: 'Achieve financial freedom with our expert tools and advice.',
	6: 'Set up the ultimate gaming station with our premium gear.',
	7: 'Get your hands on next-gen tech gadgets that make life easier.',
	8: 'Prioritize your wellness with our health-focused products.',
	9: 'Make smart nutrition choices with our expert plans.',
	10: 'Upgrade your wardrobe with our fashion-forward picks.',
	11: 'Manage your personal finances with our innovative tools.',
	12: 'Find gaming accessories that enhance your play.',
	13: 'Experience cutting-edge technology like never before.',
	14: 'Support your health with our quality supplements.',
	15: 'Fuel your athletic performance with our nutrition plans.',
	16: 'Stay stylish with our must-have fashion items.',
	17: 'Learn effective investment strategies for a secure future.',
	18: 'Equip yourself with pro gaming equipment for competitive play.',
	19: 'Incorporate tech into your everyday life seamlessly.',
	20: 'Discover holistic health products for overall well-being.',
	21: 'Get nutrition on the go with our convenient options.',
	22: 'Keep up with the latest fashion trends of 2026.',
	23: 'Utilize budgeting tools to manage your finances better.',
	24: 'Access essential gear for esports enthusiasts.',
	25: 'Find innovative tech solutions for modern problems.',
	26: 'Create health and wellness kits tailored to your needs.',
	27: 'Choose nutrition supplements that fit your lifestyle.',
	28: 'Explore stylish apparel for every occasion.',
	29: 'Utilize wealth-building resources to grow your assets.',
	30: 'Upgrade to high-performance gaming laptops.',
	31: 'Transform your home with smart technology.',
	32: 'Monitor your health with advanced devices.',
	33: 'Enhance your nutrition with our premium supplements.',
	34: 'Discover designer fashion that makes a statement.',
	35: 'Plan your finances effectively with our expert services.',
};

const offerCategoriesMap: Record<number, string[]> = {
	0: ['Gaming', 'Tech'],
	1: ['Tech'],
	2: ['Health', 'Nutrition'],
	3: ['Nutrition', 'Health'],
	4: ['Fashion'],
	5: ['Finance'],
	6: ['Gaming'],
	7: ['Tech'],
	8: ['Health'],
	9: ['Nutrition'],
	10: ['Fashion'],
	11: ['Finance'],
	12: ['Gaming'],
	13: ['Tech'],
	14: ['Health'],
	15: ['Nutrition'],
	16: ['Fashion'],
	17: ['Finance'],
	18: ['Gaming'],
	19: ['Tech'],
	20: ['Health'],
	21: ['Nutrition'],
	22: ['Fashion'],
	23: ['Finance'],
	24: ['Gaming', 'Tech'],
	25: ['Tech'],
	26: ['Health'],
	27: ['Nutrition'],
	28: ['Fashion'],
	29: ['Finance'],
	30: ['Gaming', 'Tech'],
	31: ['Tech'],
	32: ['Health'],
	33: ['Nutrition'],
	34: ['Fashion'],
	35: ['Finance'],
};

export const seedDatabase = async (): Promise<void> => {
	console.log('Seeding database...');

	await cleanupDatabase();

	await createOfferCategories();
	const influencerId = createInfluencer('John Doe', 'john@email.com', getRandomCountryCode());
	await createOffersAndPayouts(influencerId);

	console.log('Database seeding completed.');
};

const cleanupDatabase = async (): Promise<void> => {
	db.prepare('DELETE FROM influencers').run();
	db.prepare('DELETE FROM offers').run();
	db.prepare('DELETE FROM offer_categories').run();
};

const createOfferCategories = async (): Promise<void> => {
	for (const categoryName of offerCategories) {
		await createOfferCategory(categoryName);
	}
};

const createOffersAndPayouts = async (
	influencerId: number
): Promise<void> => {
	for (let i = 0; i < NUM_OFFERS; i++) {
		const title = offerTitles[i]!;
		const description = offerDescriptions[i]!;
		const categories = offerCategoriesMap[i]!;

		const offerId = await createOffer(title, description, categories);
		
		await createOfferPayoutInternal(offerId, null);

		if (getRandomBoolean() === true) {
			await createOfferPayoutInternal(offerId, influencerId);
		}
	}
};

const createOfferPayoutInternal = async (
	offerId: number,
	influencerId: number | null
): Promise<number> => {
	const baseCpaAmount = getRandomBoolean()
		? 5 + getRandomNumberMaxExclusive(16)
		: 0;
	const baseFixedAmount = baseCpaAmount === 0 || getRandomBoolean()
		? 50 + getRandomNumberMaxExclusive(151)
		: 0;

	const payoutId = await createOfferPayout(offerId, influencerId, baseCpaAmount, baseFixedAmount);

	if (getRandomBoolean() === true && baseCpaAmount > 0) {
		await createOfferPayoutOverrides(payoutId, baseCpaAmount);
	}

	return payoutId;
};

const createOfferPayoutOverrides = async (
	payoutId: number,
	baseCpaAmount: number
): Promise<void> => {
	const usedCountryCodes: string[] = [];
	const numberOfOverrides = 1 + getRandomNumberMaxExclusive(countryCodes.length - 1);

	for (let i = 0; i < numberOfOverrides; i++) {
		let countryCode = '';
		while (countryCode === '' || usedCountryCodes.includes(countryCode)) {
			countryCode = getRandomCountryCode();
		}
		usedCountryCodes.push(countryCode);

		await createOfferPayoutOverrideInternal(payoutId, baseCpaAmount, countryCode);
	}
};

const createOfferPayoutOverrideInternal = async (
	payoutId: number,
	baseCpaAmount: number,
	countryCode: string
): Promise<number> => {
	const cpaAmount = baseCpaAmount + getRandomNumberMaxExclusive(6) - 2;
	const overrideId = await createOfferPayoutOverride(payoutId, countryCode, cpaAmount);

	return overrideId;
};

const getRandomCountryCode = (): string => {
	const index = getRandomNumberMaxExclusive(countryCodes.length);
	return countryCodes[index]!;
};

const getRandomBoolean = (): boolean => {
	return Math.random() < 0.5;
};

const getRandomNumberMaxExclusive = (
	max: number
): number => {
	return Math.floor(Math.random() * max);
};