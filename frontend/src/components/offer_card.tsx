import React from "react";
import { useTranslation } from 'react-i18next';
import type { Offer } from '@shared/types/offer';
import styles from './offer_card.module.css';

interface OfferItemProps {
	offer: Offer;
}

export const OfferCard: React.FC<OfferItemProps> = ({ offer }) => {
	const { t } = useTranslation();

	return (
		<div className={styles.offerCard}>
			<h2>{offer.title}</h2>
			<OfferCategoriesList categories={offer.categories} />
			<p>{offer.description}</p>

			<h3>{t('offer.payout')}</h3>
			<OfferPayout offer={offer} />
		</div>
	);
}

const OfferCategoriesList: React.FC<{ categories: string[] }> = ({ categories }) => {
	return (
		<div className={styles.offerCategoriesContainer}>
			{categories.map((category, index) => (
				<span
					className={styles.offerCategoryBadge}
					key={index}
				>
					{category}
				</span>
			))}
		</div>
	);
}

const OfferPayout: React.FC<{ offer: Offer }> = ({ offer }) => {
	const { t } = useTranslation();
	const cpaAmountRange = getCpaAmountRange(offer);
	const fixedAmount = offer.payout.fixedAmount;

	return (
		<div className={styles.offerPayoutContainer}>
			{(cpaAmountRange.min !== 0 || cpaAmountRange.max !== 0) && (
				<div className={styles.cpaAmount}>
					<span className={styles.label}>{t('offer.cpa_amount')}</span>
					{' '}
					{cpaAmountRange.min === cpaAmountRange.max
						? `$${cpaAmountRange.min.toFixed(2)}`
						: `$${cpaAmountRange.min.toFixed(2)} - $${cpaAmountRange.max.toFixed(2)}`}
				</div>
			)}
			
			{fixedAmount !== 0 && (
				<div className={styles.fixedAmount}>
					<span className={styles.label}>{t('offer.fixed_amount')}</span>
					{' '}
					${fixedAmount.toFixed(2)}
				</div>
			)}
		</div>
	);
};

const getCpaAmountRange = (offer: Offer): { min: number; max: number } => {
	let min = offer.payout.cpaAmount;
	let max = offer.payout.cpaAmount;

	for (const override of offer.payout.overrides) {
		if (override.cpaAmount < min) {
			min = override.cpaAmount;
		}

		if (override.cpaAmount > max) {
			max = override.cpaAmount;
		}
	}

	return { min, max };
};