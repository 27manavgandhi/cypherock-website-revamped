import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import millify from 'millify';
import CoinFaq from './coinFaq';

const formatParagraph = (txt, group = 4) =>
  !txt
    ? null
    : txt
        .split(/(?<=[.!?])\s+/)
        .reduce((acc, cur, i) => {
          const idx = Math.floor(i / group);
          acc[idx] = acc[idx] ? `${acc[idx]} ${cur}` : cur;
          return acc;
        }, [])
        .map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />);

const formatByLine = (txt, grp = 4) =>
  !txt
    ? null
    : txt
        .split('\n')
        .map(l => l.trim())
        .filter(Boolean)
        .reduce((acc, cur, i) => {
          const idx = Math.floor(i / grp);
          acc[idx] = acc[idx] ? `${acc[idx]} ${cur}` : cur;
          return acc;
        }, [])
        .map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />);

const faqSchema = faqs => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(f => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer }
  }))
});

/* ------------ features w/ links ------------ */
const features = [
  {
    title: "World's first hardware wallet without seed phrase backup",
    img: '/assets/images/coin/no-seed-phrase.svg',
    link: 'https://www.cypherock.com/features/no-backup',
    text: 'Cypherock X1 removes seed‑phrase risks entirely—no paper or metal backups needed.'
  },
  {
    title: "Cypherock X1 doesn't centralize your keys like other wallets",
    img: '/assets/images/coin/centralize.svg',
    link: 'https://www.cypherock.com/features/decentralised-security',
    text: 'Your private key is split into 5 tamper‑proof parts—lose two and your funds are still safe.'
  },
  {
    title: 'Effortless Crypto Portfolio Management',
    img: '/assets/images/coin/portfolio-management.svg',
    link: 'https://www.cypherock.com/portfolio-management',
    text: 'Manage 9 000+ assets across multiple chains with the companion cySync app.'
  },
  {
    title: 'Bank‑Grade Security Features',
    img: '/assets/images/coin/security.svg',
    link: 'https://www.cypherock.com/features/security',
    text: 'Dual secure elements (EAL6+), OLED + joystick, and tamper‑proof NFC cards—true bank‑grade security.'
  }
];

/* ============ component ============ */
export default function Coin({ coin }) {
  const [expand, setExpand] = useState(false);
  const description = useMemo(
    () => formatParagraph(coin.description?.en || '', 4),
    [coin.description]
  );

  const faqs = [
    {
      question: `What is the best wallet for ${coin.name}?`,
      answer: `The best wallet for ${coin.name} is one that combines advanced security, ease of use, and support for multiple crypto assets. Cypherock X1 stands out by eliminating seed phrase backup requirements and decentralizing private keys for superior protection.`
    },
    {
      question: `How can I securely store my ${coin.name}?`,
      answer: `To securely store your ${coin.name}, consider using a hardware wallet like Cypherock X1. It splits your private key into five cryptographic parts across secure components, ensuring your funds stay safe even if you lose one, two, or even three parts.`
    },
    {
      question: 'Can I manage multiple cryptocurrencies in one wallet?',
      answer: `Yes, modern hardware wallets like Cypherock X1 support thousands of coins and tokens, including ${coin.name}. You can manage your entire crypto portfolio across multiple wallets and blockchains seamlessly.`
    },
    {
      question: `How can I recover my ${coin.name} if I lose part of my wallet?`,
      answer: `With Cypherock X1, your private key is split into 5 secure parts. As long as you have one X1 card and the X1 Vault device, you can recover your ${coin.name} even if other parts are lost.`
    },
    {
      question:
        'What security features should I look for in a hardware wallet?',
      answer: `Look for tamper-proof smartcards, EAL6+ certification, offline verification, and decentralized key storage. Cypherock X1 offers all these features to ensure bank-grade security for your ${coin.name}.`
    }
  ];

  return (
    <>
      <Helmet>
        <title>{`Best Wallet for ${coin.name} | Cypherock X1`}</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
        />
      </Helmet>
      <div className="coin-hero__wrapper">
        <section className="coin-hero__section">
          <div className="coin-hero__body-container">
            <div className="coin-hero__header">
              {coin.image?.large && (
                <img
                  className="coin-hero__logo-container--mobile"
                  src={coin.image.large}
                  alt=""
                />
              )}
              <h1 className="coin-hero__title">
                The Best Wallet for {coin.name}
              </h1>
            </div>

            <div className="coin-hero__content-container">
              <div
                className="coin-hero__desc"
                style={{ color: '#fff', lineHeight: 1.6 }}
              >
                {formatByLine(
                  `Cypherock X1 is the answer – Say goodbye to seed phrase vulnerabilities and embrace a cold storage solution that eliminates single points of failure. Cypherock X1 enhances private key security by decentralizing it across multiple tamper resistant components – 4 X1 cards and 1 vault device., your ${coin.name} stays
                   secure.To authorize a transaction, simply tap any one of the four X1 Cards on the X1 Vault device. This design ensures that even if one or two components are lost, your funds remain secure and accessible. Cypherock X1 supports over 9,000 digital assets across multiple networks. By decentralizing private keys and eliminating the need for seed phrase backups, Cypherock X1 offers a robust and user-friendly solution for long-term crypto storage.`,
                  4
                )}
              </div>
            </div>

            <a
              className="cy-btn cy-btn-primary"
              href="https://www.cypherock.com/product/cypherock-x1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Get your Cypherock X1</span>
            </a>
          </div>

          {coin.image?.large && (
            <img
              className="coin-hero__logo-container--desktop"
              src={coin.image.large}
              alt=""
            />
          )}
        </section>
      </div>

      {/* -------- WHAT IS -------- */}
      <div className="coin-about__wrapper">
        <section className="coin-about__section">
          <h2 className="coin-about__title">
            What is {coin.name} ({coin.symbol.toUpperCase()})
          </h2>

          <div className="coin-about__content-container">
            {/* Gecko card styled like screenshot */}
            <div
              className="coin-about__gecko-card-container"
              style={{
                background: '#1c1c1c',
                borderRadius: 12,
                padding: 24,
                boxShadow: '0 0 0 1px #242424',
                maxWidth: 340,
                width: '100%'
              }}
            >
              <div
                className="coin-about__gecko-card-header"
                style={{ gap: 16 }}
              >
                {coin.image?.large && (
                  <img
                    src={coin.image.large}
                    alt=""
                    style={{ width: 64, height: 64 }}
                  />
                )}
                <div style={{ color: '#fff' }}>
                  <div style={{ fontSize: 24, fontWeight: 600 }}>
                    {coin.name}
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 600 }}>
                    ({coin.symbol.toUpperCase()})
                  </div>
                  <div style={{ fontSize: 18, marginTop: 12 }}>
                    {coin.market_data?.current_price?.usd
                      ? coin.market_data.current_price.usd.toFixed(8)
                      : 'N/A'}
                    <br />$ USD
                    <br />(
                    {coin.market_data?.price_change_24h_in_currency?.usd
                      ? `${coin.market_data.price_change_24h_in_currency.usd.toFixed(
                          5
                        )} $`
                      : 'N/A'}
                    )
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3,1fr)',
                  textAlign: 'center',
                  borderTop: '1px solid #242424',
                  borderLeft: '1px solid #242424'
                }}
              >
                {[
                  ['Rank', coin.market_cap_rank ?? 'N/A'],
                  [
                    'Market Cap',
                    coin.market_data?.market_cap?.usd
                      ? `$ ${millify(coin.market_data.market_cap.usd)}`
                      : 'N/A'
                  ],
                  [
                    'Volume (24h)',
                    coin.market_data?.total_volume?.usd
                      ? `$ ${millify(coin.market_data.total_volume.usd)}`
                      : 'N/A'
                  ]
                ].map(([label, val]) => (
                  <div
                    key={label}
                    style={{
                      padding: '20px 4px',
                      borderRight: '1px solid #242424',
                      borderBottom: '1px solid #242424',
                      color: '#fff'
                    }}
                  >
                    <div style={{ fontSize: 18, opacity: 0.8 }}>{label}</div>
                    <div style={{ fontSize: 24, fontWeight: 600 }}>{val}</div>
                  </div>
                ))}
              </div>

              <div
                className="coin-about__gecko-card-footer"
                style={{ textAlign: 'center', marginTop: 12 }}
              >
                <span style={{ color: '#aaa' }}>Powered by </span>
                <a
                  href="https://www.coingecko.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CoinGecko
                </a>
              </div>
            </div>

            {/* description */}
            <div
              className="coin-about__desc-container"
              style={{ position: 'relative' }}
            >
              <div
                className={`coin-description ${
                  expand ? 'expanded' : 'collapsed'
                }`}
                style={{
                  maxHeight: expand ? 'none' : '18em',
                  overflow: 'hidden',
                  transition: 'max-height 0.5s ease',
                  color: '#fff',
                  lineHeight: 1.6
                }}
              >
                {description}
              </div>

              {coin.description?.en.replace(/<[^>]+>/g, '').length > 500 && (
                <button
                  onClick={() => setExpand(!expand)}
                  className="cy-btn cy-btn-secondary"
                  style={{
                    position: 'absolute',
                    bottom: -20,
                    right: 0,
                    padding: '4px 8px',
                    fontSize: '0.875rem',
                    lineHeight: 1.2,
                    minWidth: 'unset'
                  }}
                >
                  {expand ? 'Less…' : 'More…'}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>

      <div className="coin-cysync__wrapper">
        <section className="coin-cysync__section">
          <h2 className="coin-cysync__title" style={{ color: '#FFFFFF' }}>
            Manage your {coin.name} Using cySync Desktop
          </h2>
          <p
            className="coin-cysync__subtitle"
            style={{ color: '#FFFFFF', lineHeight: '1.6' }}
          >
            CySync App comes with your Cypherock X1 to help you seamlessly
            manage your crypto assets
          </p>
          <img
            className="coin-cysync__cysync-app-img"
            alt="CySync App is supported on MacOS, Windows and Linux"
            src="/assets/images/portfolio-management/app.svg"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--desktop"
            alt="We support all major platforms"
            src="/assets/images/get-started/supported-stripe.svg"
          />
          {/* <img
            className="coin-cysync_supports-img coin-cysync_supports-img--tab"
            alt="We support all major platforms"
            src="/assets/images/coin/supports--tab.svg"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--mobile"
            alt="We support all major platforms"
            src="/assets/images/coin/supports--mobile.svg" */}
          {/* /> */}
          <a
            className="cy-btn cy-btn-secondary"
            href="/get-started"
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginTop: '1rem' }}
          >
            <span>Get Started</span>
          </a>
        </section>
      </div>

      <div className="coin-why-is-x1-best__wrapper">
        <section className="coin-why-is-x1-best__section">
          <img
            className="coin-why-is-x1-best__coinbureau-badge"
            alt="Rated 4.8/5 by Coinbureau"
            src="/assets/images/coin/coinbureau-badge.svg"
          />
          <h2
            className="coin-why-is-x1-best__heading"
            style={{ color: '#FFFFFF' }}
          >
            Why Cypherock X1 is The Best {coin.name} Wallet?
          </h2>
          <p
            className="coin-why-is-x1-best__detail"
            style={{ color: '#FFFFFF', lineHeight: '1.6' }}
          >
            Cypherock X1 reigns supreme as the best cold wallet rated by{' '}
            <a
              href="https://www.coinbureau.com/review/cypherock-review/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Coin Bureau
            </a>
            , blending open-source reliability with top-tier security. Audited
            by{' '}
            <a
              href="https://www.cypherock.com/keylabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Keylabs
            </a>
            , the hardware security firm that has found vulnerabilities in
            Ledger and Trezor.
          </p>
        </section>
      </div>

      {features.map(f => (
        <div className="coin-features__wrapper" key={f.title}>
          <section className="coin-features__section">
            <img
              className="coin-features__feature-img"
              src={f.img}
              alt={f.title}
            />
            <div
              className="coin-features__content-container"
              style={{ display: 'flex', flexDirection: 'column' }}
            >
              <h3 className="coin-features__title" style={{ color: '#fff' }}>
                {f.title}
              </h3>
              <div className="coin-features__desc" style={{ color: '#fff' }}>
                {f.text}
              </div>
              <div style={{ marginTop: 'auto', textAlign: 'right' }}>
                <a
                  href={f.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: '#ccc', // white‑grey tone
                    textDecoration: 'none'
                  }}
                >
                  Learn more…
                </a>
              </div>
            </div>
          </section>
        </div>
      ))}
      <CoinFaq faqs={faqs} />
    </>
  );
}
