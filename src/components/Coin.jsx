import React from 'react';
import { Helmet } from 'react-helmet';
import millify from 'millify';

export default function Coin({ coin }) {
  const meta = `Store ${coin.name.toUpperCase()} safely with Cypherock X1 — no seed‑phrase risks.`;

  return (
    <>
      <Helmet>
        <title>{`Best ${coin.name} Wallet | Cypherock X1`}</title>
        <meta name="description" content={meta} />
        <link
          rel="canonical"
          href={`https://www.cypherock.com/coin/${coin.id}`}
        />
      </Helmet>

      <main
        style={{ maxWidth: 960, margin: '0 auto', padding: 24, color: '#fff' }}
      >
        <h1 style={{ fontSize: 36, marginBottom: 8 }}>
          The Best Wallet for {coin.name}
        </h1>
        <p style={{ marginBottom: 32 }}>{meta}</p>

        <section style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
          {coin.image?.large && (
            <img
              src={coin.image.large}
              alt={coin.name}
              width={96}
              height={96}
            />
          )}
          <div>
            <h2>
              {coin.name} ({coin.symbol.toUpperCase()})
            </h2>
            <p>
              Price:&nbsp;
              {coin.market_data?.current_price?.usd
                ? `$${coin.market_data.current_price.usd}`
                : 'N/A'}
              &nbsp;| Rank: {coin.market_cap_rank ?? 'N/A'}
            </p>
            <p>
              Market cap:&nbsp;
              {coin.market_data?.market_cap?.usd
                ? `$${millify(coin.market_data.market_cap.usd)}`
                : 'N/A'}
            </p>
            <p>
              24h Volume:&nbsp;
              {coin.market_data?.total_volume?.usd
                ? `$${millify(coin.market_data.total_volume.usd)}`
                : 'N/A'}
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
