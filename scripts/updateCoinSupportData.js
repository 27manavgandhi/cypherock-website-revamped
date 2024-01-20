import fs from 'fs/promises';

const run = async () => {
  try {
    const response = await fetch(
      'https://raw.githubusercontent.com/Cypherock/cypherock-cysync/develop/packages/coins/src/evm/erc20.json'
    );

    const coinData = await response.json();
    let updatedData = {};
    const currentData = JSON.parse(
      await fs.readFile('../src/components/CoinSupport/Hero/coinData.json')
    );
    for (let i = 0; i < currentData.length; i++) {
      const coin = currentData[i];
      if (coin.hasOwnProperty('coinIcon')) {
        updatedData[coin.id] = { ...coin, platforms: [{ [coin.chain]: {} }] };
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
      '../src/components/CoinSupport/Hero/coinData.json',
      JSON.stringify(
        Object.values(updatedData).sort((a, b) => b.market_cap - a.market_cap)
      )
    );
  } catch (err) {
    console.error(err);
  }
};

run();
