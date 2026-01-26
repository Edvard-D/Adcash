import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { OfferList } from './components/offer_list';
import { SearchBar } from './components/search_bar';
import { fetchOffers } from './services/api_service';
import type { Offer } from '@shared/types/offer';

function App() {
	const { t } = useTranslation();
	const [offers, setOffers] = useState<Offer[]>([]);
	const [searchTerm, setSearchTerm] = useState<string>('');
	const [isLoading, setIsLoading] = useState<boolean>(false);

	useEffect(() => {
		fetchOffers()
			.then((data) => {
				setOffers(data.offers);
				setIsLoading(false);
			})
			.catch((error) => {
				console.error('Error fetching offers:', error);
				setIsLoading(false);
			});
	}, []);

	const filteredOffers = offers.filter((offer) =>
		offer.title.toLowerCase().includes(searchTerm.toLowerCase())
	);

	if (isLoading)
	{
		return <div>{t('common.loading')}</div>;
	}

	return (
		<div className="app-container">
			<h1>{t('common.heading')}</h1>
			<SearchBar
				searchTerm={searchTerm}
				setSearchTerm={setSearchTerm}
				placeholder={t('common.search_placeholder')}
			/>
			<OfferList offers={filteredOffers} />
		</div>
	);
}

export default App;