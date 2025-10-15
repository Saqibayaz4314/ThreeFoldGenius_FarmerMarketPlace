// src/services/aiService.js
import api from "./api";

/**
 * Ask AI assistant a question (Gemini API)
 * @param {string} prompt - User's question or prompt
 * @returns {Promise} AI response
 */
export const askAI = async (prompt) => {
  const response = await api.post("/gemini/ask", { prompt });
  return response.data;
};

/**
 * Get AI-suggested price for a product
 * @param {Object} productData - { title, category, region, quantity }
 * @returns {Promise} AI price suggestion
 */
export const getAIPriceSuggestion = async (productData) => {
  const prompt = `Suggest a fair market price for ${productData.title} in ${productData.category} category from ${productData.region}. Quantity: ${productData.quantity}. Give only the price in PKR.`;
  const response = await askAI(prompt);
  return response;
};

/**
 * Get farming tips from AI
 * @param {string} question - Farming-related question
 * @returns {Promise} AI farming tips
 */
export const getFarmingTips = async (question) => {
  const prompt = `As a farming expert, answer this question: ${question}`;
  const response = await askAI(prompt);
  return response;
};

/**
 * Get product quality check tips
 * @param {string} productName - Name of the product
 * @returns {Promise} Quality check tips
 */
export const getQualityCheckTips = async (productName) => {
  const prompt = `How to check quality of ${productName}? Give brief tips for buyers.`;
  const response = await askAI(prompt);
  return response;
};

/**
 * Get market insights
 * @param {string} category - Product category
 * @returns {Promise} Market insights
 */
export const getMarketInsights = async (category) => {
  const prompt = `Give market insights for ${category} products in Pakistan farmer marketplace.`;
  const response = await askAI(prompt);
  return response;
};
