const { BLOCKCHAIN_API_BASE_URL } = require('../config/api.config');
const AppError = require('../utils/AppError');

async function fetchBlockchainInfo() {
  try {
    const response = await fetch(BLOCKCHAIN_API_BASE_URL);

    if (!response.ok) {
      throw new AppError('External API error', response.status);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof AppError) throw error;

    throw new AppError('Failed to fetch blockchain data', 500);
  }
}

module.exports = { fetchBlockchainInfo };
