// src/components/Coin/index.jsx
import React, { useState } from 'react'; // Removed useEffect
import { Helmet } from 'react-helmet';
import millify from 'millify';
// Removed getCoinData import
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material';
// Removed CircularProgress import
import CoinFaq from './coinFaq';

// Styled Components for Accordion
// Recommendation: Move these to a shared file (e.g., src/components/Coin/CoinAccordionStyles.js)
// and import them here and in coinFaq.jsx to avoid duplication.
const AccordionStyled = styled(MuiAccordion)({
  margin: '1.5rem 0rem',
  background: 'rgba(0,0,0,0)',
  color: '#FFFFFF',
  border: '1px solid rgba(0, 0, 0, 0.125)',
  boxShadow: 'none',
  '&:not(:last-child)': {
    borderBottom: 0
  },
  '&:before': {
    display: 'none'
  },
  '& .Mui-expanded': {
    margin: 'auto'
  }
});

const AccordionSummaryStyled = styled(MuiAccordionSummary)({
  backgroundColor: 'rgba(0,0,0,0)',
  borderBottom: '1px solid rgba(0, 0, 0, 0.125)',
  marginBottom: -1,
  minHeight: 56,
  '& .Mui-expanded': {
    minHeight: 56
  },
  '& .MuiAccordionSummary-content': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  }
});

const AccordionDetailsStyled = styled(MuiAccordionDetails)({
  padding: '16px',
  borderBottom: '0.5px solid rgba(255,255,255,0.4)',
  '& p': {
    marginBottom: '1rem',
    color: '#FFFFFF'
  },
  '& a': {
    color: '#e0b36a',
    textDecoration: 'none'
  },
  '& a:hover': {
    color: '#aa813e'
  },
  '& ol, & ul': {
    listStyle: 'auto'
  }
});

// Helper functions to format paragraphs (keep as they are needed for rendering)
const formatParagraph = (text, groupSize = 4) => {
  if (!text) return null;
  const sentences = [];
  let currentSentence = '';
  let insideTag = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    if (char === '<') {
      insideTag = true;
    }
    if (char === '>') {
      insideTag = false;
    }
    currentSentence += char;
    if (!insideTag) {
      if (char === '.' || char === '!' || char === '?') {
        const nextChar = text[i + 1];
        if (nextChar === ' ' || nextChar === undefined) {
          sentences.push(currentSentence.trim());
          currentSentence = '';
          if (nextChar === ' ') {
            i++;
          }
        }
      }
    }
  }
  if (currentSentence.trim()) {
    sentences.push(currentSentence.trim());
  }
  const groupedSentences = [];
  for (let i = 0; i < sentences.length; i += groupSize) {
    groupedSentences.push(sentences.slice(i, i + groupSize).join(' '));
  }
  return groupedSentences.map((para, idx) => (
    <p
      key={idx}
      style={{ marginBottom: '1em', color: '#FFFFFF' }}
      dangerouslySetInnerHTML={{ __html: para }}
    />
  ));
};

const formatParagraphByLine = (text, linesPerGroup = 4) => {
  if (!text) return null;
  const allLines = text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line !== '');
  const groupedLines = [];
  for (let i = 0; i < allLines.length; i += linesPerGroup) {
    groupedLines.push(allLines.slice(i, i + linesPerGroup).join(' '));
  }
  return groupedLines.map((para, idx) => (
    <p
      key={idx}
      style={{ marginBottom: '1em', color: '#FFFFFF' }}
      dangerouslySetInnerHTML={{ __html: para }}
    />
  ));
};

// [SEO ENHANCEMENT]: Helper to generate FAQ JSON-LD schema data (keep as is)
const createFaqSchema = faqs => {
  if (!faqs || faqs.length === 0) return null;
  const mainEntity = faqs
    .filter(f => f.question && f.answer)
    .map(f => {
      const plainAnswer =
        typeof f.answer === 'string'
          ? f.answer
          : f.answer?.props?.children // Basic attempt to get text from <p> tag
          ? typeof f.answer.props.children === 'string'
            ? f.answer.props.children
            : 'Visit our site for more details.'
          : 'Visit our site for more details.'; // Fallback for complex JSX
      return {
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: plainAnswer.replace(/<[^>]+>/g, '') // Strip HTML tags for schema text
        }
      };
    });

  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity
  };
};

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
    img: '/assets/images/coin/no-seed-phrase.svg'
  },
  {
    title: "Cypherock X1 doesn't centralize your keys like other wallets",
    desc: (
      <div>
        <p>
          Cypherock X1 hardware wallet decentralizes your private keys to give
          you 10x more security. Your private keys are split into 5 parts
          cryptographically and are housed in 5 tamper-resistant hardware
          components – 4 X1 cards and 1 X1 vault. Losing 1 or 2 components
          doesn't mean losing funds!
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
          You can import seed phrases of up-to 4 wallets like Metamask, Ledger,
          Trezor, Trust Wallet into Cypherock X1 and use Cypherock X1 as a seed
          phrase backup. Sounds cool, isn’t it?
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
    img: '/assets/images/coin/seed-phrase-backup.svg'
  },
  {
    title: 'Effortless Crypto Portfolio Management',
    desc: (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <p>
          Simplify your crypto journey with our user-friendly app “cySync”.
          Cypherock X1 is designed for both beginners and experts, ensuring
          seamless crypto portfolio management across multiple wallets without
          compromising on security.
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
    img: '/assets/images/coin/portfolio-management.svg'
  },
  {
    title: 'Bank-Grade Security Features',
    desc: (
      <div>
        <p>
          Elevate your digital asset protection with tamper-proof NFC enabled
          smartcards, EAL6+ certification, dual-chip architecture, OLED display,
          and a joystick for offline verification. Cypherock X1 offers
          bank-grade security in the convenience of a hardware wallet.
        </p>
      </div>
    ),
    img: '/assets/images/coin/security.svg'
  },
  {
    title: 'Seamlessly Connect With dApps',
    desc: (
      <div>
        <p>
          Connect with your favorite DeFi dApps effortlessly. Cypherock X1
          integrates flawlessly with WalletConnect, ensuring a smooth and secure
          crypto experience every time.
        </p>
      </div>
    ),
    img: '/assets/images/coin/dApps.svg'
  }
];

// --- Component Definition ---
// Accepts `slug` and `coinData` as props from Astro
const Coin = ({ slug, coinData }) => {
  // State only for UI interaction (description expansion)
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  // Remove the useEffect hook for fetching data - data comes via props

  // Basic check: If coinData is missing, render an error.
  // This shouldn't happen if Astro's page logic is correct, but it's a safety net.
  if (!coinData) {
    console.error('Coin component rendered without coinData prop.');
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          color: 'white',
          padding: '2rem',
          textAlign: 'center'
        }}
      >
        <Typography variant="h5">
          Error: Could not load data for this coin. It might be unsupported or
          there was an issue fetching the information.
        </Typography>
      </div>
    );
  }

  // Calculate description directly from the prop
  const description = formatParagraph(coinData.description?.en || '', 4);

  // Define coin-specific FAQs using the coinData prop
  const coinFaqs = [
    {
      question: `What is the best wallet for ${coinData.name}?`,
      answer: `The best wallet for ${coinData.name} is one that combines advanced security, ease of use, and support for multiple crypto assets. Cypherock X1 stands out by eliminating seed phrase backup requirements and decentralizing private keys for superior protection.`
    },
    {
      question: `How can I securely store my ${coinData.name}?`,
      answer: (
        <p>
          To securely store your {coinData.name}, consider using a hardware
          wallet like Cypherock X1. It splits your private key into five
          cryptographic parts across secure components, ensuring your funds stay
          safe even if you lose one, two, or even three parts.
        </p>
      )
    },
    {
      question: 'Can I manage multiple cryptocurrencies in one wallet?',
      answer: (
        <p>
          Yes, modern hardware wallets like Cypherock X1 support thousands of
          coins and tokens, including {coinData.name}. You can manage your
          entire crypto portfolio across multiple wallets and blockchains
          seamlessly.
        </p>
      )
    },
    {
      question: `How can I recover my ${coinData.name} if I lose part of my wallet?`,
      answer: (
        <p>
          With Cypherock X1, your private key is split into 5 secure parts. As
          long as you have one X1 card and the X1 Vault device, you can recover
          your {coinData.name} even if other parts are lost.
        </p>
      )
    },
    {
      question:
        'What security features should I look for in a hardware wallet?',
      answer: (
        <p>
          Look for tamper-proof smartcards, EAL6+ certification, offline
          verification, and decentralized key storage. Cypherock X1 offers all
          these features to ensure bank-grade security for your {coinData.name}.
        </p>
      )
    }
  ];

  // [SEO ENHANCEMENT]: Generate FAQ structured data using the coinData prop
  const faqSchema = createFaqSchema(coinFaqs);

  // [SEO ENHANCEMENT]: Dynamic meta description using the coinData prop
  const metaDescription = `Discover ${
    coinData.name
  } (${coinData.symbol?.toUpperCase()}) and learn why Cypherock X1 is the best secure hardware wallet. Eliminate seed phrase backups and store ${
    coinData.name
  } with multi-layered security.`;

  // Render the component using the coinData prop
  return (
    <>
      {/* SEO Meta Tags and FAQ Structured Data */}
      {/* Data now comes directly from props, ensuring it's available for SSR/SSG */}
      <Helmet>
        <title>{`Best Wallet for ${coinData.name} | Cypherock X1`}</title>
        <meta name="description" content={metaDescription} />
        <link rel="canonical" href={`https://www.cypherock.com/coin/${slug}`} />
        {faqSchema && (
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        )}
      </Helmet>

      {/* Coin Hero Section - Uses coinData prop */}
      <div className="coin-hero__wrapper">
        <section className="coin-hero__section">
          <div className="coin-hero__body-container">
            <div className="coin-hero__header">
              <div className="coin-hero__logo-container--mobile">
                {coinData.image?.large && (
                  <img alt={coinData.name} src={coinData.image.large} />
                )}
              </div>
              {/* Heading uses coinData prop */}
              <h1 className="coin-hero__title">
                The Best Wallet for {coinData.name}
              </h1>
            </div>
            <div className="coin-hero__content-container">
              <div
                className="coin-hero__desc"
                style={{ color: '#FFFFFF', lineHeight: '1.6' }}
              >
                {/* Using static text formatter, doesn't need coinData here directly */}
                {formatParagraphByLine(
                  `
                  Cypherock X1 is the answer – Say goodbye to seed phrase vulnerabilities and embrace a cold storage solution that eliminates single points of failure.
                  Cypherock X1 enhances private key security by decentralizing it across multiple tamper resistant components – 4 X1 cards and 1 vault device.

                  To authorize a transaction, simply tap any one of the four X1 Cards on the X1 Vault device. This design ensures that even if one or two components are lost, your funds remain secure and accessible. Cypherock X1 supports over 9,000 digital assets across multiple networks.

                  By decentralizing private keys and eliminating the need for seed phrase backups, Cypherock X1 offers a robust and user-friendly solution for long-term crypto storage.
                  `,
                  5 // Group by 5 lines for paragraphs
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
              <span>Get your Cypherock X1</span>
            </a>
          </div>
          <div className="coin-hero__logo-container--desktop">
            {/* Image uses coinData prop */}
            {coinData.image?.large && (
              <img alt={coinData.name} src={coinData.image.large} />
            )}
          </div>
        </section>
      </div>

      {/* Coin About Section - Uses coinData prop */}
      <div className="coin-about__wrapper">
        <section className="coin-about__section">
          {/* Heading uses coinData prop */}
          <h2 className="coin-about__title" style={{ color: '#FFFFFF' }}>
            What is {coinData.name} ({coinData.symbol?.toUpperCase()})
          </h2>
          <div className="coin-about__content-container">
            {/* Gecko Card uses coinData prop */}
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
                      {coinData.name} ({coinData.symbol?.toUpperCase() || ''})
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
                          5 // Adjusted precision for change
                        )} $`
                      : 'N/A'}
                    )
                  </span>
                </div>
              </div>
              <div className="coin-about__gecko-card-body">
                <div className="coin-about__gecko-card-body-row">
                  <span
                    className="coin-about__gecko-card-body-row-title"
                    style={{ color: '#FFFFFF' }}
                  >
                    Rank
                  </span>
                  <span
                    className="coin-about__gecko-card-body-row-content"
                    style={{ color: '#FFFFFF' }}
                  >
                    {coinData.market_cap_rank ?? 'N/A'}{' '}
                    {/* Use nullish coalescing */}
                  </span>
                </div>
                <div className="coin-about__gecko-card-body-row">
                  <span
                    className="coin-about__gecko-card-body-row-title"
                    style={{ color: '#FFFFFF' }}
                  >
                    Market Cap
                  </span>
                  <span
                    className="coin-about__gecko-card-body-row-content"
                    style={{ color: '#FFFFFF' }}
                  >
                    {coinData.market_data?.market_cap?.usd
                      ? `$ ${millify(coinData.market_data.market_cap.usd)}`
                      : 'N/A'}
                  </span>
                </div>
                <div className="coin-about__gecko-card-body-row">
                  <span
                    className="coin-about__gecko-card-body-row-title"
                    style={{ color: '#FFFFFF' }}
                  >
                    Volume (24h)
                  </span>
                  <span
                    className="coin-about__gecko-card-body-row-content"
                    style={{ color: '#FFFFFF' }}
                  >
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
            {/* Description uses the calculated 'description' variable */}
            <div
              className="coin-about__desc-container"
              style={{ position: 'relative', marginTop: '2rem' }}
            >
              <div
                className={`coin-description ${
                  isDescriptionExpanded ? 'expanded' : 'collapsed'
                }`}
                style={{
                  maxHeight: isDescriptionExpanded ? 'none' : '18em', // Control height
                  overflow: 'hidden',
                  transition: 'max-height 0.5s ease',
                  lineHeight: '1.6',
                  color: '#FFFFFF' // Ensure text color
                }}
              >
                {description} {/* Render the formatted description */}
              </div>
              {/* Expand/Collapse button logic remains the same, depends on original text length */}
              {(() => {
                const plainText = coinData.description?.en?.replace(
                  /<[^>]+>/g,
                  ''
                );
                if (plainText && plainText.length > 500) {
                  // Example length threshold
                  return (
                    <button
                      onClick={() =>
                        setIsDescriptionExpanded(!isDescriptionExpanded)
                      }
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
                        bottom: isDescriptionExpanded ? '-1.5rem' : '0', // Adjust position based on state
                        right: '0',
                        zIndex: 1 // Ensure button is clickable
                      }}
                      aria-expanded={isDescriptionExpanded}
                      aria-label={
                        isDescriptionExpanded
                          ? 'Collapse description'
                          : 'Expand description'
                      }
                    >
                      {isDescriptionExpanded ? 'Less...' : 'More...'}
                    </button>
                  );
                }
                return null;
              })()}
            </div>
          </div>
        </section>
      </div>

      {/* cySync Section - Uses coinData prop */}
      <div className="coin-cysync__wrapper">
        <section className="coin-cysync__section">
          {/* Heading uses coinData prop */}
          <h2 className="coin-cysync__title" style={{ color: '#FFFFFF' }}>
            Manage your {coinData.name} Using cySync Desktop
          </h2>
          <p
            className="coin-cysync__subtitle"
            style={{ color: '#FFFFFF', lineHeight: '1.6' }}
          >
            CySync App comes with your Cypherock X1 to help you seamlessly
            manage your crypto assets
          </p>
          {/* Static images and button */}
          <img
            className="coin-cysync__cysync-app-img"
            alt="CySync App is supported on MacOS, Windows and Linux"
            src="/assets/images/coin/cysync-app-img.png"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--desktop"
            alt="We support all major platforms"
            src="/assets/images/coin/supports--desktop.svg"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--tab"
            alt="We support all major platforms"
            src="/assets/images/coin/supports--tab.svg"
          />
          <img
            className="coin-cysync_supports-img coin-cysync_supports-img--mobile"
            alt="We support all major platforms"
            src="/assets/images/coin/supports--mobile.svg"
          />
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

      {/* Why Cypherock X1 is Best Section - Uses coinData prop */}
      <div className="coin-why-is-x1-best__wrapper">
        <section className="coin-why-is-x1-best__section">
          <img
            className="coin-why-is-x1-best__coinbureau-badge"
            alt="Rated 4.8/5 by Coinbureau"
            src="/assets/images/coin/coinbureau-badge.svg"
          />
          {/* Heading uses coinData prop */}
          <h2
            className="coin-why-is-x1-best__heading"
            style={{ color: '#FFFFFF' }}
          >
            Why Cypherock X1 is The Best {coinData.name} Wallet?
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

      {/* Features Section (Static - no changes needed) */}
      {features.map(({ title, desc, img }) => (
        <div className="coin-features__wrapper" key={title}>
          <section className="coin-features__section">
            <img className="coin-features__feature-img" src={img} alt={title} />
            <div className="coin-features__content-container">
              <h3 className="coin-features__title" style={{ color: '#FFFFFF' }}>
                {title}
              </h3>
              <div className="coin-features__desc" style={{ color: '#FFFFFF' }}>
                {desc}
              </div>
            </div>
          </section>
        </div>
      ))}

      {/* Coin FAQ Section - Pass the generated coinFaqs */}
      <CoinFaq faqs={coinFaqs} />
    </>
  );
};

export default Coin;
