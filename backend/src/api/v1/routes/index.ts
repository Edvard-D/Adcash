import { Router } from 'express';
import * as healthControllers from '../controllers/health_controllers.js';
import * as offerControllers from '../controllers/offer_controllers.js';
import * as offerPayoutControllers from '../controllers/offer_payout_controllers.js';

const router = Router();

/**
 * GET /health
 * @returns {Object} 200 - An object indicating the server is healthy
 * @returns {string} 200.message - Health status message
 */
router.get('/health', healthControllers.getHealth);

/**
 * GET /offers
 * @param {number} [influencerId] - Optional influencer ID to customize offer data
 * @param {number} [limit] - Optional limit for pagination
 * @param {number} [offset] - Optional offset for pagination
 * @returns {Object} 200 - An object containing an array of offers, the total count of offers, and success message
 * @returns {Offer[]} 200.offers - List of offers
 * @returns {number} 200.offersCount - Total number of offers
 * @returns {string} 200.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
 */
router.get('/offers', offerControllers.getOffers);

/**
 * GET /offers/:id
 * @param {number} id - Offer ID
 * @param {number} [influencerId] - Optional influencer ID to customize offer data
 * @returns {Object} 200 - An object containing the requested offer and success message
 * @returns {Offer} 200.offer - The requested offer
 * @returns {string} 200.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 404 - Offer not found
 * @returns {Error} 500 - Internal server error
*/
router.get('/offers/:id', offerControllers.getOffer);

/**
 * POST /offers
 * @param {string} title - Title of the offer
 * @param {string} description - Description of the offer
 * @param {string[]} categories - Categories associated with the offer
 * @returns {Object} 201 - An object containing the ID of the newly created offer and success message
 * @returns {number} 201.id - ID of the created offer
 * @returns {string} 201.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
*/
router.post('/offers', offerControllers.createOffer);

/**
 * PUT /offers/:id
 * @param {number} id - Offer ID
 * @param {string} [title] - Updated title of the offer
 * @param {string} [description] - Updated description of the offer
 * @param {string[]} [categories] - Updated categories associated with the offer
 * @returns {Object} 200 - An object indicating successful update
 * @returns {string} 200.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 404 - Offer not found
 * @returns {Error} 500 - Internal server error
*/
router.put('/offers/:id', offerControllers.updateOffer);

/**
 * DELETE /offers/:id
 * @param {number} id - Offer ID
 * @returns {void} 204 - No content
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
*/
router.delete('/offers/:id', offerControllers.deleteOffer);

/**
 * GET /offers/categories
 * @returns {Object} 200 - An object containing an array of offer categories and success message
 * @returns {OfferCategory[]} 200.categories - List of offer categories
 * @returns {string} 200.message - Success message
 * @returns {Error} 500 - Internal server error
 */
router.get('/offers/categories', offerControllers.getOfferCategories);

/**
 * POST /offers/categories
 * @param {string} name - Name of the new offer category
 * @returns {Object} 201 - An object containing the ID of the newly created offer category and success message
 * @returns {number} 201.id - ID of the created offer category
 * @returns {string} 201.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
 */
router.post('/offers/categories', offerControllers.createOfferCategory);

/**
 * GET /offers/:id/payouts
 * @param {number} id - Offer ID
 * @param {number} [influencerId] - Optional influencer ID to filter payouts
 * @returns {Object} 200 - An object containing the requested offer payout and success message
 * @returns {OfferPayout} 200.payout - The requested offer payout
 * @returns {string} 200.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 404 - Offer payout not found
 * @returns {Error} 500 - Internal server error
 */
router.get('/offers/:id/payouts', offerPayoutControllers.getOfferPayout);

/**
 * POST /offers/:id/payouts
 * @param {number} id - Offer ID
 * @param {number} influencerId - Influencer ID
 * @param {number} cpaAmount - Cost per action amount
 * @param {number} fixedAmount - Fixed amount
 * @returns {Object} 201 - An object containing the ID of the newly created offer payout and success message
 * @returns {number} 201.id - ID of the created offer payout
 * @returns {string} 201.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
 */
router.post('/offers/:id/payouts', offerPayoutControllers.createOfferPayout);

/**
 * PUT /offers/payouts/:id
 * @param {number} id - Offer Payout ID
 * @param {number} influencerId - Updated Influencer ID
 * @param {number} cpaAmount - Updated Cost per action amount
 * @param {number} fixedAmount - Updated Fixed amount
 * @returns {Object} 200 - An object indicating successful update
 * @returns {string} 200.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 404 - Offer payout not found
 * @returns {Error} 500 - Internal server error
 */
router.put('/offers/payouts/:id', offerPayoutControllers.updateOfferPayout);

/**
 * DELETE /offers/payouts/:id
 * @param {number} id - Offer Payout ID
 * @returns {void} 204 - No content
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
 */
router.delete('/offers/payouts/:id', offerPayoutControllers.deleteOfferPayout);

/**
 * POST /offers/payouts/:id/overrides
 * @param {number} id - Offer Payout ID
 * @param {string} countryCode - Country code for the override
 * @param {number} cpaAmount - Cost per action amount for the override
 * @returns {Object} 201 - An object containing the ID of the newly created offer payout override and success message
 * @returns {number} 201.id - ID of the created offer payout override
 * @returns {string} 201.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
 */
router.post('/offers/payouts/:id/overrides', offerPayoutControllers.createOfferPayoutOverride);

/**
 * PUT /offers/payouts/overrides/:id
 * @param {number} id - Offer Payout Override ID
 * @param {string} countryCode - Updated country code for the override
 * @param {number} cpaAmount - Updated cost per action amount for the override
 * @returns {Object} 200 - An object indicating successful update
 * @returns {string} 200.message - Success message
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 404 - Offer payout override not found
 * @returns {Error} 500 - Internal server error
 */
router.put('/offers/payouts/overrides/:id', offerPayoutControllers.updateOfferPayoutOverride);

/**
 * DELETE /offers/payouts/overrides/:id
 * @param {number} id - Offer Payout Override ID
 * @returns {void} 204 - No content
 * @returns {Error} 400 - Validation errors
 * @returns {Error} 500 - Internal server error
 */
router.delete('/offers/payouts/overrides/:id', offerPayoutControllers.deleteOfferPayoutOverride);

export default router;