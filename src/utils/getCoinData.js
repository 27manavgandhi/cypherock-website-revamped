import axios from 'axios';

/**
 * Return detailed data for a coin or `null` if the request fails / times out.
 * Never throws – caller is responsible for handling `null`.
 */
const getCoinData = async (coin = 'bitcoin', { timeout = 4000 } = {}) => {
  try {
    const res = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${coin}`,
      { timeout }
    );

    /* Basic sanity‑check: real coins have id + symbol */
    if (!res?.data?.id || !res?.data?.symbol) return null;

    return res.data;
  } catch (err) {
    console.error(`CoinGecko fetch failed for ${coin}:`, err.message);
    return null;
  }
};

export default getCoinData;
