import React, { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet';
import millify from 'millify';
import Typography from '@mui/material/Typography';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import { styled } from '@mui/material';
import CoinFaq from './coinFaq';

/* ---------- styled FAQ accordions ---------- */
const Acc = styled(MuiAccordion)({
  margin: '1.5rem 0',
  background: 'rgba(0,0,0,0)',
  color: '#fff',
  border: '1px solid rgba(0,0,0,0.125)',
  boxShadow: 'none',
  '&:before': { display: 'none' }
});
const AccSum = styled(MuiAccordionSummary)({
  background: 'rgba(0,0,0,0)',
  borderBottom: '1px solid rgba(0,0,0,0.125)',
  minHeight: 56,
  '& .MuiAccordionSummary-content': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});
const AccDet = styled(MuiAccordionDetails)({
  padding: 16,
  borderBottom: '0.5px solid rgba(255,255,255,0.4)',
  '& p': { marginBottom: '1rem', color: '#fff' }
});

/* ---------- helpers ---------- */
const formatParagraph = (txt, group = 4) => {
  if (!txt) return null;
  const s = txt.split(/(?<=[.!?])\s+/);
  const out = [];
  for (let i = 0; i < s.length; i += group)
    out.push(s.slice(i, i + group).join(' '));
  return out.map((p, i) => (
    <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
  ));
};

const formatByLine = (txt, grp = 4) => {
  if (!txt) return null;
  const lines = txt
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean);
  const out = [];
  for (let i = 0; i < lines.length; i += grp)
    out.push(lines.slice(i, i + grp).join(' '));
  return out.map((p, i) => (
    <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
  ));
};

const faqSchema = faqs =>
  faqs?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(f => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: typeof f.answer === 'string' ? f.answer : 'See details above'
          }
        }))
      }
    : null;

/* ---------- static arrays ---------- */
const features = [
  {
    title: "World's first hardware wallet without seed phrase backup",
    img: '/assets/images/coin/no-seed-phrase.svg',
    desc: `Cypherock X1 eliminates seed‑phrase risks forever.`
  },
  {
    title: "Cypherock X1 doesn't centralize your keys like other wallets",
    img: '/assets/images/coin/centralize.svg',
    desc: `Your key is split across 5 tamper‑proof devices. Lose two – funds stay safe.`
  },
  {
    title: 'Effortless Crypto Portfolio Management',
    img: '/assets/images/coin/portfolio-management.svg',
    desc: `Manage 9 000+ assets in one dashboard with the cySync app.`
  },
  {
    title: 'Bank‑Grade Security Features',
    img: '/assets/images/coin/security.svg',
    desc: `EAL6+ secure elements, dual‑chip design, OLED & joystick for offline verification.`
  }
];

export default function Coin({ coin }) {
  const [expand, setExpand] = useState(false);
  const description = useMemo(
    () => formatParagraph(coin.description?.en || '', 4),
    [coin.description]
  );

  const faqs = [
    { question: `Best wallet for ${coin.name}?`, answer: `Cypherock X1.` },
    {
      question: 'Can I recover if I lose parts?',
      answer: `Any X1 Vault plus one X1 Card restores your wallet.`
    },
    {
      question: 'Does Cypherock X1 support dApps?',
      answer: `Yes, connect via WalletConnect for DeFi, NFTs, and more.`
    }
  ];
  const faqLD = faqSchema(faqs);

  return (
    <>
      <Helmet>
        <title>{`Best Wallet for ${coin.name} | Cypherock X1`}</title>
        {faqLD && (
          <script type="application/ld+json">{JSON.stringify(faqLD)}</script>
        )}
      </Helmet>

      {/* ============ HERO ============ */}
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
              <div className="coin-hero__desc">
                {formatByLine(
                  `Cypherock X1 removes seed‑phrase vulnerabilities by splitting your key across
                   multiple tamper‑proof devices. Even if parts are lost, your ${coin.name} stays
                   secure. Supports 9 000+ assets on every major chain.`,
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

      {/* ============ ABOUT ============ */}
      <div className="coin-about__wrapper">
        <section className="coin-about__section">
          <h2 className="coin-about__title">
            What is {coin.name} ({coin.symbol.toUpperCase()})
          </h2>

          <div className="coin-about__content-container">
            <div className="coin-about__gecko-card-container">
              <div className="coin-about__gecko-card-header">
                {coin.image?.large && (
                  <img
                    src={coin.image.large}
                    alt=""
                    className="coin-about__gecko-card-coin-logo"
                  />
                )}
                <div>
                  <span className="coin-about__gecko-card-header-coin-title">
                    {coin.name} ({coin.symbol.toUpperCase()})
                  </span>
                  <span className="coin-about__gecko-card-header-coin-details">
                    {coin.market_data?.current_price?.usd
                      ? `$${coin.market_data.current_price.usd.toFixed(7)}`
                      : 'N/A'}
                  </span>
                </div>
              </div>

              <div className="coin-about__gecko-card-body">
                <div>
                  Rank&nbsp;<strong>{coin.market_cap_rank ?? 'N/A'}</strong>
                </div>
                <div>
                  Market cap&nbsp;
                  <strong>
                    {coin.market_data?.market_cap?.usd
                      ? `$${millify(coin.market_data.market_cap.usd)}`
                      : 'N/A'}
                  </strong>
                </div>
                <div>
                  Volume&nbsp;
                  <strong>
                    {coin.market_data?.total_volume?.usd
                      ? `$${millify(coin.market_data.total_volume.usd)}`
                      : 'N/A'}
                  </strong>
                </div>
              </div>

              <div className="coin-about__gecko-card-footer">
                Powered by&nbsp;
                <a
                  href="https://www.coingecko.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  CoinGecko
                </a>
              </div>
            </div>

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
                  transition: 'max-height 0.5s ease'
                }}
              >
                {description}
              </div>

              {coin.description?.en.replace(/<[^>]+>/g, '').length > 500 && (
                <button
                  onClick={() => setExpand(!expand)}
                  className="cy-btn cy-btn-secondary"
                  style={{ position: 'absolute', bottom: -24, right: 0 }}
                >
                  {expand ? 'Less...' : 'More...'}
                </button>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* ============ cySync banner ============ */}
      <div className="coin-cysync__wrapper">
        <section className="coin-cysync__section">
          <h2 className="coin-cysync__title">
            Manage your {coin.name} using cySync Desktop
          </h2>
          <p className="coin-cysync__subtitle">
            The cySync app ships with every Cypherock X1 for seamless portfolio
            management.
          </p>
          <img
            className="coin-cysync__cysync-app-img"
            src="/assets/images/coin/cysync-app-img.png"
            alt="CySync app preview"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--desktop"
            src="/assets/images/coin/supports--desktop.svg"
            alt=""
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--tab"
            src="/assets/images/coin/supports--tab.svg"
            alt=""
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--mobile"
            src="/assets/images/coin/supports--mobile.svg"
            alt=""
          />
          <a
            className="cy-btn cy-btn-secondary"
            href="/get-started"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>Get Started</span>
          </a>
        </section>
      </div>

      {/* ============ WHY BEST ============ */}
      <div className="coin-why-is-x1-best__wrapper">
        <section className="coin-why-is-x1-best__section">
          <img
            className="coin-why-is-x1-best__coinbureau-badge"
            src="/assets/images/coin/coinbureau-badge.svg"
            alt="Rated 4.8/5 by CoinBureau"
          />
          <h2 className="coin-why-is-x1-best__heading">
            Why Cypherock X1 is the Best {coin.name} Wallet
          </h2>
          <p className="coin-why-is-x1-best__detail">
            Rated the best cold wallet by&nbsp;
            <a
              href="https://www.coinbureau.com/review/cypherock-review/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Coin Bureau
            </a>
            &nbsp;and audited by&nbsp;
            <a
              href="https://www.cypherock.com/keylabs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Keylabs
            </a>
            , the researchers who uncovered Ledger &amp; Trezor flaws.
          </p>
        </section>
      </div>

      {/* ============ FEATURES ============ */}
      {features.map(f => (
        <div className="coin-features__wrapper" key={f.title}>
          <section className="coin-features__section">
            <img
              className="coin-features__feature-img"
              src={f.img}
              alt={f.title}
            />
            <div className="coin-features__content-container">
              <h3 className="coin-features__title">{f.title}</h3>
              <p className="coin-features__desc">{f.desc}</p>
            </div>
          </section>
        </div>
      ))}

      {/* ============ FAQ ============ */}
      <CoinFaq faqs={faqs} />
    </>
  );
}
