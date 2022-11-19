import axios from "axios";
import fs from "fs/promises";

export function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const PER_PAGE = 250;

const getMarketCaps = async (coinList) => {
  const coinNames = coinList.map((elem) => elem.id).join(",");
  const API = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=${coinNames}&order=market_cap_desc&per_page=${PER_PAGE}&page=1&sparkline=false`;

  const response = await axios.get(API);
  const coinMarketCaps = [];

  for (const coin of coinList) {
    const coinGeckoCoin = response.data.find((elem) => elem.id === coin.id);
    if (coinGeckoCoin) {
      coinMarketCaps.push({ ...coin, market_cap: coinGeckoCoin.market_cap });
    } else {
      coinMarketCaps.push({ ...coin, market_cap: 0 });
    }
  }

  return coinMarketCaps;
};

const run = async () => {
  const coinData = JSON.parse(await fs.readFile("coinData.json"));
  const newList = [];
  let i = 0;

  while (newList.length < coinData.length) {
    const coins = coinData.slice(i, i + PER_PAGE);
    try {
      const marketCaps = await getMarketCaps(coins);
      newList.push(...marketCaps);
      console.log({
        len: newList.length,
        i,
        coins: coins.length,
        res: marketCaps.length,
      });
      await sleep(4000);
      i += PER_PAGE;
    } catch (error) {
      console.log(error);
      console.log("Retrying...");
      await sleep(4000);
    }
  }

  fs.writeFile(
    "coinWithMarketCap.json",
    JSON.stringify(
      newList.sort((a, b) => b.market_cap - a.market_cap),
      undefined,
      2
    )
  );
};

run();
