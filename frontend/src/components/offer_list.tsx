import React from "react";
import { useTranslation } from 'react-i18next';
import { OfferCard } from "./offer_card";
import type { Offer } from '@shared/types/offer';
import styles from './offer_list.module.css';

interface OfferListProps {
	offers: Offer[];
}

export const OfferList: React.FC<OfferListProps> = ({
	offers,
}: OfferListProps) => {
	const { t } = useTranslation();

	return (
		<div className={styles.offerList}>
			{offers.length === 0 ? (
				<h2>{t('common.no_offers')}</h2>
			) : (
				offers.map((offer) => (
					<OfferCard key={offer.id} offer={offer} />
				))
			)}
		</div>
	);
};