import axios from 'axios';
import type { Offer } from '@shared/types/offer';

const API_BASE_URL = 'http://localhost:3000/api/v1';
const INFLUENCER_ID = 0;

export const fetchOffers = async (): Promise<{ offers: Offer[], offersCount: number }> => {
  const response = await axios.get<{ offers: Offer[], offersCount: number }>(`${API_BASE_URL}/offers?influencerId=${INFLUENCER_ID}`);
  
  return response.data;
}