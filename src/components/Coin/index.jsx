import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import millify from 'millify';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material';
import CoinFaq from './coinFaq';

/* ---------- styled‑components ---------- */

const AccordionStyled = styled(MuiAccordion)({
  margin: '1.5rem 0rem',
  background: 'rgba(0,0,0,0)',
  color: '#FFFFFF',
  border: '1px solid rgba(0, 0, 0, 0.125)',
  boxShadow: 'none',
  '&:not(:last-child)': { borderBottom: 0 },
  '&:before': { display: 'none' },
  '& .Mui-expanded': { margin: 'auto' }
});

const AccordionSummaryStyled = styled(MuiAccordionSummary)({
  backgroundColor: 'rgba(0,0,0,0)',
  borderBottom: '1px solid rgba(0, 0, 0, 0.125)',
  marginBottom: -1,
  minHeight: 56,
  '& .Mui-expanded': { minHeight: 56 },
  '& .MuiAccordionSummary-content': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});

const AccordionDetailsStyled = styled(MuiAccordionDetails)({
  padding: '16px',
  borderBottom: '0.5px solid rgba(255,255,255,0.4)',
  '& p': { marginBottom: '1rem', color: '#FFFFFF' },
  '& a': { color: '#e0b36a', textDecoration: 'none' },
  '& a:hover': { color: '#aa813e' },
  '& ol, & ul': { listStyle: 'auto' }
});

/* ---------- helpers ---------- */

const formatParagraph = (text, groupSize = 4) => {
  if (!text) return null;
  const sentences = [];
  let current = '';
  let inTag = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '<') inTag = true;
    if (ch === '>') inTag = false;
    current += ch;
    if (!inTag && (ch === '.' || ch === '!' || ch === '?')) {
      const next = text[i + 1];
      if (next === ' ' || next === undefined) {
        sentences.push(current.trim());
        current = '';
        if (next === ' ') i++;
      }
    }
  }
  if (current.trim()) sentences.push(current.trim());
  const out = [];
  for (let i = 0; i < sentences.length; i += groupSize)
    out.push(sentences.slice(i, i + groupSize).join(' '));
  return out.map((p, idx) => (
    <p
      key={idx}
      style={{ marginBottom: '1em', color: '#FFFFFF' }}
      dangerouslySetInnerHTML={{ __html: p }}
    />
  ));
};

const formatParagraphByLine = (text, linesPerGroup = 4) => {
  if (!text) return null;
  const all = text
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  const out = [];
  for (let i = 0; i < all.length; i += linesPerGroup)
    out.push(all.slice(i, i + linesPerGroup).join(' '));
  return out.map((p, idx) => (
    <p
      key={idx}
      style={{ marginBottom: '1em', color: '#FFFFFF' }}
      dangerouslySetInnerHTML={{ __html: p }}
    />
  ));
};

const createFaqSchema = faqs =>
  faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text:
              typeof f.answer === 'string'
                ? f.answer
                : 'Visit our site for more details.'
          }
        }))
      }
    : null;

/* ---------- static feature list ---------- */

const features = [
  {
    title: "World's first hardware wallet without seed phrase backup",
    desc: (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <p>
          Cypherock X1 eliminates seed phrase risks, waving goodbye to
          vulnerabilities and potential failures. No more metal backups or paper
          backups needed – we've redesigned security for your peace of mind.
        </p>
        <div style={{ marginTop: 'auto', textAlign: 'right' }}>
          <a
            href="https://www.cypherock.com/features/no-backup"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more...
          </a>
        </div>
      </div>
    ),
    img: '/assets/images/coin/no-seed-phrase.webp'
  },
  {
    title: "Cypherock X1 doesn't centralize your keys like other wallets",
    desc: (
      <div>
        <p>
          Cypherock X1 hardware wallet decentralizes your private keys to give
          you 10× more security. Your private keys are split into 5 parts across
          4 X1 cards and 1 X1 vault. Losing 1 or 2 components doesn't mean
          losing funds!
        </p>
      </div>
    ),
    img: '/assets/images/coin/centralize.svg'
  },
  {
    title: 'Use Cypherock X1 as a seed phrase backup',
    desc: (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <p>
          Import seed phrases of up to 4 wallets (Metamask, Ledger, Trezor,
          Trust Wallet) into Cypherock X1 and use it as a seed‑phrase backup.
        </p>
        <div style={{ marginTop: 'auto', textAlign: 'right' }}>
          <a
            href="https://www.cypherock.com/wallet-backup"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more...
          </a>
        </div>
      </div>
    ),
    img: '/assets/images/coin/seed-phrase-backup.webp'
  },
  {
    title: 'Effortless Crypto Portfolio Management',
    desc: (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <p>
          Simplify your crypto journey with our user‑friendly app “cySync”.
          Cypherock X1 is designed for both beginners and experts, ensuring
          seamless portfolio management without compromising on security.
        </p>
        <div style={{ marginTop: 'auto', textAlign: 'right' }}>
          <a
            href="https://www.cypherock.com/portfolio-management"
            target="_blank"
            rel="noopener noreferrer"
          >
            Learn more...
          </a>
        </div>
      </div>
    ),
    img: '/assets/images/coin/portfolio-management.webp'
  },
  {
    title: 'Bank‑Grade Security Features',
    desc: (
      <div>
        <p>
          Tamper‑proof NFC smartcards, EAL6+ certified secure elements,
          dual‑chip architecture, OLED display, and a joystick for offline
          verification — all in one wallet.
        </p>
      </div>
    ),
    img: '/assets/images/coin/security.webp'
  },
  {
    title: 'Seamlessly Connect With dApps',
    desc: (
      <div>
        <p>
          Connect to your favourite DeFi dApps through WalletConnect, enjoying a
          secure and smooth experience every time.
        </p>
      </div>
    ),
    img: '/assets/images/coin/dApps.webp'
  }
];

/* ---------- main component ---------- */

const Coin = ({ coinData }) => {
  const [expandedDesc, setExpandedDesc] = useState(false);
  const description = useMemo(
    () => formatParagraph(coinData.description?.en || '', 4),
    [coinData.description]
  );

  const faqs = [
    {
      question: `What is the best wallet for ${coinData.name}?`,
      answer: `The best wallet for ${coinData.name} is Cypherock X1. It removes seed‑phrase risks and decentralises your private keys for unmatched protection.`
    },
    {
      question: `How can I securely store my ${coinData.name}?`,
      answer: (
        <p>
          Store {coinData.name} with Cypherock X1. Your key is split into five
          cryptographic parts, so your funds stay safe even if some parts are
          lost.
        </p>
      )
    },
    {
      question: 'Can I manage multiple cryptocurrencies in one wallet?',
      answer: (
        <p>
          Yes. Cypherock X1 supports thousands of assets, including{' '}
          {coinData.name}, letting you manage your entire portfolio in one
          place.
        </p>
      )
    },
    {
      question: `How do I recover my ${coinData.name} if I lose part of my wallet?`,
      answer: (
        <p>
          Any one X1 card plus the vault is enough to restore access to your{' '}
          {coinData.name}. Lose up to three parts and you’re still safe.
        </p>
      )
    },
    {
      question: 'Which security features matter most in a hardware wallet?',
      answer: (
        <p>
          Tamper‑proof smartcards, EAL6+ secure elements, offline signing, and
          decentralised key storage. Cypherock X1 has them all.
        </p>
      )
    }
  ];

  const faqSchema = createFaqSchema(faqs);

  const metaDescription = `Discover ${
    coinData.name
  } (${coinData.symbol?.toUpperCase()}) and learn why Cypherock X1 is the safest hardware wallet. Eliminate seed‑phrase backups and store ${
    coinData.name
  } with multi‑layered security.`;

  return (
    <>
      <Helmet>
        <title>{`Best Wallet for ${coinData.name} | Cypherock X1`}</title>
        <meta name="description" content={metaDescription} />
        <link
          rel="canonical"
          href={`https://www.cypherock.com/coin/${coinData.id}`}
        />
        {faqSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
      </Helmet>

      {/* ---------- HERO ---------- */}
      <div className="coin-hero__wrapper">
        <section className="coin-hero__section">
          <div className="coin-hero__body-container">
            <div className="coin-hero__header">
              <div className="coin-hero__logo-container--mobile">
                {coinData.image?.large && (
                  <img alt={coinData.name} src={coinData.image.large} />
                )}
              </div>
              <h1 className="coin-hero__title">
                The Best Wallet for {coinData.name}
              </h1>
            </div>
            <div className="coin-hero__content-container">
              <div
                className="coin-hero__desc"
                style={{ color: '#FFFFFF', lineHeight: '1.6' }}
              >
                {formatParagraphByLine(
                  `
                  Cypherock X1 removes seed‑phrase vulnerabilities, decentralising your private key
                  across four X1 Cards and one vault device. Authorise transactions by tapping any
                  card on the vault — even if cards are lost, your funds stay safe. Over 9,000
                  assets supported.
                  `,
                  5
                )}
              </div>
            </div>
            <a
              className="cy-btn cy-btn-primary"
              href="https://www.cypherock.com/product/cypherock-x1"
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: '1rem' }}
            >
              <span>Get your Cypherock X1</span>
            </a>
          </div>
          <div className="coin-hero__logo-container--desktop">
            {coinData.image?.large && (
              <img alt={coinData.name} src={coinData.image.large} />
            )}
          </div>
        </section>
      </div>

      {/* ---------- ABOUT ---------- */}
      <div className="coin-about__wrapper">
        <section className="coin-about__section">
          <h2 className="coin-about__title" style={{ color: '#FFFFFF' }}>
            What is {coinData.name} ({coinData.symbol?.toUpperCase()})
          </h2>
          <div className="coin-about__content-container">
            <div className="coin-about__gecko-card-container">
              <div className="coin-about__gecko-card-header">
                {coinData.image?.large && (
                  <img
                    alt={coinData.name}
                    src={coinData.image.large}
                    className="coin-about__gecko-card-coin-logo--tab"
                  />
                )}
                <div className="coin-about__gecko-card-header-content-container">
                  <div>
                    {coinData.image?.large && (
                      <img
                        alt={coinData.name}
                        src={coinData.image.large}
                        className="coin-about__gecko-card-coin-logo--mobile"
                      />
                    )}
                    <span
                      className="coin-about__gecko-card-header-coin-title"
                      style={{ color: '#FFFFFF' }}
                    >
                      {coinData.name} ({coinData.symbol?.toUpperCase()})
                    </span>
                  </div>
                  <span
                    className="coin-about__gecko-card-header-coin-details"
                    style={{ color: '#FFFFFF' }}
                  >
                    {coinData.market_data?.current_price?.usd
                      ? coinData.market_data.current_price.usd.toFixed(7)
                      : 'N/A'}{' '}
                    $ USD (
                    {coinData.market_data?.price_change_24h_in_currency?.usd
                      ? `${coinData.market_data.price_change_24h_in_currency.usd.toFixed(
                          5
                        )} $`
                      : 'N/A'}
                    )
                  </span>
                </div>
              </div>
              <div className="coin-about__gecko-card-body">
                <div className="coin-about__gecko-card-body-row">
                  <span style={{ color: '#FFFFFF' }}>Rank</span>
                  <span style={{ color: '#FFFFFF' }}>
                    {coinData.market_cap_rank || 'N/A'}
                  </span>
                </div>
                <div className="coin-about__gecko-card-body-row">
                  <span style={{ color: '#FFFFFF' }}>Market Cap</span>
                  <span style={{ color: '#FFFFFF' }}>
                    {coinData.market_data?.market_cap?.usd
                      ? `$ ${millify(coinData.market_data.market_cap.usd)}`
                      : 'N/A'}
                  </span>
                </div>
                <div className="coin-about__gecko-card-body-row">
                  <span style={{ color: '#FFFFFF' }}>Volume (24h)</span>
                  <span style={{ color: '#FFFFFF' }}>
                    {coinData.market_data?.total_volume?.usd
                      ? `$ ${millify(coinData.market_data.total_volume.usd)}`
                      : 'N/A'}
                  </span>
                </div>
              </div>
              <div className="coin-about__gecko-card-footer">
                <p style={{ color: '#FFFFFF' }}>
                  Powered by{' '}
                  <a
                    href="https://www.coingecko.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    CoinGecko
                  </a>
                </p>
              </div>
            </div>

            {/* collapsible project description */}
            <div
              className="coin-about__desc-container"
              style={{ position: 'relative', marginTop: '2rem' }}
            >
              <div
                className={`coin-description ${
                  expandedDesc ? 'expanded' : 'collapsed'
                }`}
                style={{
                  maxHeight: expandedDesc ? 'none' : '18em',
                  overflow: 'hidden',
                  transition: 'max-height 0.5s ease',
                  lineHeight: '1.6',
                  color: '#FFFFFF'
                }}
              >
                {description}
              </div>
              {coinData.description?.en.replace(/<[^>]+>/g, '').length >
                500 && (
                <button
                  onClick={() => setExpandedDesc(!expandedDesc)}
                  style={{
                    backgroundColor: '#e0b36a',
                    color: '#1a1919',
                    border: 'none',
                    borderRadius: '4px',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 'bold',
                    position: 'absolute',
                    bottom: '-1.5rem',
                    right: 0
                  }}
                  aria-expanded={expandedDesc}
                >
                  {expandedDesc ? 'Less...' : 'More...'}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* ---------- cySync ---------- */}
      <div className="coin-cysync__wrapper">
        <section className="coin-cysync__section">
          <h2 className="coin-cysync__title" style={{ color: '#FFFFFF' }}>
            Manage your {coinData.name} Using cySync Desktop
          </h2>
          <p
            className="coin-cysync__subtitle"
            style={{ color: '#FFFFFF', lineHeight: '1.6' }}
          >
            CySync ships with Cypherock X1 so you can seamlessly manage your
            crypto assets.
          </p>
          <img
            className="coin-cysync__cysync-app-img"
            alt="CySync App is supported on MacOS, Windows and Linux"
            src="/assets/images/portfolio-management/app.svg"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--desktop"
            alt="Supported platforms"
            src="/assets/images/get-started/supported-stripe.svg"
          />
          {/* <img                  assets/images/get-started/supported-stripe.svg
            className="coin-cysync_supports-img coin-cysync_supports-img--tab"
            alt="Supported platforms"
            src="/assets/images/coin/supports--tab.webp"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--mobile"
            alt="Supported platforms"
            src="/assets/images/coin/supports--mobile.webp"
          /> */}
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

      {/* ---------- WHY BEST ---------- */}
      <div className="coin-why-is-x1-best__wrapper">
        <section className="coin-why-is-x1-best__section">
          <img
            className="coin-why-is-x1-best__coinbureau-badge"
            alt="Rated 4.8/5 by Coinbureau"
            src="/assets/images/coin/coinbureau-badge.webp"
          />
          <h2
            className="coin-why-is-x1-best__heading"
            style={{ color: '#FFFFFF' }}
          >
            Why Cypherock X1 is The Best {coinData.name} Wallet?
          </h2>
          <p
            className="coin-why-is-x1-best__detail"
            style={{ color: '#FFFFFF', lineHeight: '1.6' }}
          >
            Cypherock X1 is the top‑rated cold wallet by{' '}
            <a
              href="https://www.coinbureau.com/review/cypherock-review/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Coin Bureau
            </a>{' '}
            and audited by{' '}
            <a
              href="https://www.cypherock.com/keylabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Keylabs
            </a>
            , the security researchers who found vulnerabilities in Ledger and
            Trezor.
          </p>
        </section>
      </div>

      {/* ---------- FEATURES ---------- */}
      {features.map(f => (
        <div className="coin-features__wrapper" key={f.title}>
          <section className="coin-features__section">
            <img
              className="coin-features__feature-img"
              src={f.img}
              alt={f.title}
            />
            <div className="coin-features__content-container">
              <h3 className="coin-features__title" style={{ color: '#FFFFFF' }}>
                {f.title}
              </h3>
              <div className="coin-features__desc" style={{ color: '#FFFFFF' }}>
                {f.desc}
              </div>
            </div>
          </section>
        </div>
      ))}

      {/* ---------- FAQ ---------- */}
      <CoinFaq faqs={faqs} />
    </>
  );
};

export default Coin;
