import fs from 'fs/promises';

const run = async () => {
  const coinData = JSON.parse(
    await fs.readFile('./src/components/CoinSupport/Hero/coinData.json')
  );

  fs.writeFile(
    'coinSorted.json',
    JSON.stringify(
      coinData.sort((a, b) => b.market_cap - a.market_cap),
      undefined,
      2
    )
  );
};

run();
