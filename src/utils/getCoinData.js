import axios from 'axios';

export default async function getCoinData(id, timeout = 4000) {
  try {
    const { data } = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${id}`,
      { timeout }
    );
    if (!data?.id || !data?.symbol) return null;
    return data;
  } catch {
    return null;
  }
}
