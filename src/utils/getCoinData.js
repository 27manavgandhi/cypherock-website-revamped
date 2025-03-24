import axios from 'axios';

/**
 * Fetches detailed information about a specific cryptocurrency.
 * @param {string} coin - The unique identifier for the cryptocurrency (e.g., 'bitcoin').
 * @returns {Object} - The cryptocurrency data.
 * @throws Will throw an error if the API request fails.
 */
const getCoinData = async (coin = 'bitcoin') => {
  try {
    const res = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${coin}`
    );
    console.log(res.data);
    return res.data;
    p;
  } catch (err) {
    console.error(
      `Error fetching data for ${coin}:`,
      err.response?.data || err.message
    );
    throw err; // Propagate the error to be handled by the caller
  }
};

export default getCoinData;
