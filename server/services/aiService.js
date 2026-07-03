const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-flash-latest' });

/**
 * Generate a festival marketing strategy using Gemini AI
 * @param {string} festivalName
 * @param {string} businessType
 * @param {string} location
 * @returns {Promise<{products, caption, hashtags, offer, tips}>}
 */
const generateFestivalStrategy = async (festivalName, businessType, location, shopName, whatsappNumber) => {
  const prompt = `You are GrowthMitra, an AI growth assistant for Indian small vendors.
Festival: ${festivalName} | Business: ${businessType} | Location: ${location || 'India'}
Vendor Name: ${shopName || 'Not specified'} | WhatsApp: ${whatsappNumber || 'Not specified'}

Generate a detailed marketing strategy for this vendor to maximize sales during this festival.
Respond ONLY in valid JSON with no extra text or markdown:
{
  "products": ["product1", "product2", "product3"],
  "caption": "A compelling social media caption for this festival (2-3 sentences)",
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5"],
  "offer": "A specific discount/offer recommendation (e.g. '20% off on all sweets bundles')",
  "tips": ["Actionable tip 1", "Actionable tip 2", "Actionable tip 3"]
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();

  // Strip markdown code fences if Gemini wraps it
  const cleaned = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch (parseError) {
    console.error('Gemini JSON parse error. Raw text:', text);
    throw new Error('AI returned malformed JSON. Please try again.');
  }
};

/**
 * Generate marketing content (caption, hashtags, tips, discount)
 * @param {string} product
 * @param {string} festival
 * @param {string} offer
 * @param {string} audience
 * @param {string} language
 * @returns {Promise<{caption, hashtags, tips, discount_suggestion}>}
 */
const generateMarketingContent = async (product, festival, offer, audience, language, shopName, whatsappNumber, businessType) => {
  const prompt = `You are GrowthMitra AI, marketing assistant for Indian small vendors.
Product: ${product} | Festival: ${festival || 'General'} | Offer: ${offer || 'None'} | Audience: ${audience || 'General public'}
Business Type: ${businessType || 'Not specified'} | Vendor Name: ${shopName || 'Not specified'} | WhatsApp: ${whatsappNumber || 'Not specified'}

Create compelling marketing content for this Indian small business vendor.
Respond ONLY in valid JSON (no markdown, no extra text):
{
  "caption": "An engaging post in ${language || 'Hinglish'}, 2-3 sentences, with emojis",
  "hashtags": ["#hashtag1", "#hashtag2", "#hashtag3", "#hashtag4", "#hashtag5"],
  "tips": ["Actionable marketing tip 1", "Actionable marketing tip 2", "Actionable marketing tip 3"],
  "discount_suggestion": "A specific, creative offer idea (e.g. 'Buy 2 get 1 free on mithai boxes')"
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const cleaned = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch (parseError) {
    console.error('Marketing content parse error. Raw:', text);
    throw new Error('AI returned malformed response. Please try again.');
  }
};

/**
 * Generate a sales strategy using Gemini AI
 * @param {string} businessType
 * @param {string} location
 * @param {string} product
 * @param {string} targetCustomers
 * @param {string} priceRange
 * @returns {Promise<{pricing_strategy, offers, upsell_ideas, promotion_tips}>}
 */
const generateSalesStrategy = async (businessType, location, product, targetCustomers, priceRange, shopName, whatsappNumber) => {
  const prompt = `You are GrowthMitra, an expert AI business strategy advisor for Indian small vendors.
Business Type: ${businessType} | Location: ${location || 'India'} | Product: ${product}
Target Customers: ${targetCustomers || 'General public'} | Price Range: ${priceRange || 'Not specified'}
Vendor Name: ${shopName || 'Not specified'} | WhatsApp: ${whatsappNumber || 'Not specified'}

Generate a comprehensive sales strategy to help this vendor grow their business.
Respond ONLY in valid JSON (no markdown, no extra text):
{
  "pricing_strategy": ["Specific pricing advice 1", "Specific pricing advice 2", "Specific pricing advice 3"],
  "offers": ["Creative offer idea 1", "Creative offer idea 2", "Creative offer idea 3"],
  "upsell_ideas": ["Upsell/cross-sell idea 1", "Upsell/cross-sell idea 2", "Upsell/cross-sell idea 3"],
  "promotion_tips": ["Promotion tip 1", "Promotion tip 2", "Promotion tip 3"]
}`;

  const result = await model.generateContent(prompt);
  const text = result.response.text().trim();
  const cleaned = text.replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/\s*```$/i, '').trim();

  try {
    return JSON.parse(cleaned);
  } catch (parseError) {
    console.error('Sales strategy parse error. Raw:', text);
    throw new Error('AI returned malformed response. Please try again.');
  }
};

module.exports = { generateFestivalStrategy, generateMarketingContent, generateSalesStrategy };
