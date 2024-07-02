import fs from 'fs/promises';
import * as coins from '@cypherock/coins';

const { erc20JsonList, trc20JsonList } = coins.default;

const run = async () => {
  try {
    const coinData = [...trc20JsonList, ...erc20JsonList];
    let updatedData = {};
    const currentData = JSON.parse(
      await fs.readFile('./src/components/CoinSupport/Hero/coinData.json')
    );
    for (let i = 0; i < currentData.length; i++) {
      const coin = currentData[i];
      if (coin.hasOwnProperty('coinIcon') || coin.isParentCoin) {
        updatedData[coin.id] = { ...coin, platforms: { [coin.chain]: {} } };
      }
    }
    for (let i = 0; i < coinData.length; i++) {
      const coin = coinData[i];
      if (updatedData[coin.id]) {
        updatedData[coin.id].platforms = {
          ...updatedData[coin.id].platforms,
          ...coin.platforms
        };
      } else {
        updatedData[coin.id] = coin;
      }
    }
    fs.writeFile(
      './src/components/CoinSupport/Hero/coinData.json',
      JSON.stringify(
        Object.values(updatedData).sort((a, b) => b.market_cap - a.market_cap),
        undefined,
        2
      )
    );
  } catch (err) {
    console.error(err);
  }
};

run();
