import React, { useState, useEffect } from 'react';
import millify from 'millify';
import getCoinData from '@utils/getCoinData';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material';
import CircularProgress from '@mui/material/CircularProgress';
import CoinFaq from './CoinFaq';

// Styled Components for Accordion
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

// Features Array with JSX Descriptions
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

/**
 * Helper Function: Splits text into sentences without breaking HTML tags.
 * Inserts an empty line after every four sentences to enhance readability.
 * @param {string} text - The original text with possible HTML tags.
 * @param {number} groupSize - Number of sentences per paragraph.
 * @returns {Array<JSX.Element>} - An array of <p> elements.
 */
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
        // Check if the next character is a space or end of string
        const nextChar = text[i + 1];
        if (nextChar === ' ' || nextChar === undefined) {
          sentences.push(currentSentence.trim());
          currentSentence = '';
          // Skip the space after punctuation if it's there
          if (nextChar === ' ') {
            i++;
          }
        }
      }
    }
  }

  // Push any remaining sentence
  if (currentSentence.trim()) {
    sentences.push(currentSentence.trim());
  }

  // Group sentences into specified batch sizes
  const groupedSentences = [];
  for (let i = 0; i < sentences.length; i += groupSize) {
    groupedSentences.push(sentences.slice(i, i + groupSize).join(' '));
  }

  // Return an array of <p> elements with preserved HTML using dangerouslySetInnerHTML
  return groupedSentences.map((para, idx) => (
    <p
      key={idx}
      style={{ marginBottom: '1em', color: '#FFFFFF' }}
      dangerouslySetInnerHTML={{ __html: para }}
    />
  ));
};

/**
 * NEW Helper Function: Splits text by lines and inserts a break after every 4 lines.
 * @param {string} text - The original text (multi-line string).
 * @param {number} linesPerGroup - Number of lines per group.
 * @returns {Array<JSX.Element>} - An array of <p> elements.
 */
const formatParagraphByLine = (text, linesPerGroup = 4) => {
  if (!text) return null;

  // Split text by new lines, trim and filter out empty lines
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

/**
 * Component: Coin
 * Displays detailed information about a specific cryptocurrency.
 */
const Coin = ({ slug }) => {
  const [coinData, setCoinData] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [description, setDescription] = useState('');
  const allowedPlatforms = [
    'binance-smart-chain',
    'solana',
    'arbitrum-one',
    'litecoin',
    'xrp',
    'dash',
    'polygon',
    'optimism',
    'tron',
    'starknet',
    'optimistic-ethereum',
    'ethereum',
    'polygon-pos',
    'dogecoin',
    'avalanche'
  ];
  const allowedNullCoins = [
    'bitcoin',
    'solana',
    'ethereum',
    'litecoin',
    'dogecoin',
    'dash',
    'avalanche-2',
    'avalanche',
    'optimism',
    'polygon',
    'fantom'
  ];

  useEffect(() => {
    let isMounted = true;

    const fetchCoinData = async () => {
      try {
        const res = await getCoinData(slug);
        if (isMounted) {
          // Allow coin if:
          // 1. asset_platform_id is in allowedPlatforms OR
          // 2. asset_platform_id is null AND coin id is in allowedNullCoins
          if (
            res &&
            (allowedPlatforms.includes(res.asset_platform_id) ||
              (res.asset_platform_id === null &&
                allowedNullCoins.includes(res.id)))
          ) {
            setCoinData(res);
            // Format the coin's description
            const formattedDescription = formatParagraph(
              res.description?.en || '',
              4
            );
            setDescription(formattedDescription);
          } else {
            window.location.href = '/404';
            return;
          }
          setLoading(false);
        }
      } catch (error) {
        if (isMounted) {
          console.error('Error fetching coin data:', error);
          setLoading(false);
          window.location.href = '/404';
        }
      }
    };

    fetchCoinData();

    return () => {
      isMounted = false;
    };
  }, [slug]);

  // If loading, show the spinner
  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh'
        }}
      >
        <CircularProgress color="primary" />
      </div>
    );
  }

  // Handle the case where coinData is null
  if (!coinData) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          color: 'white'
        }}
      >
        <Typography variant="h5">
          Error: Could not load data for {slug} or it's not a supported chain.
        </Typography>
      </div>
    );
  }

  // Define the Coin-specific FAQs
  const coinFaqs = [
    {
      question: `What is the best wallet for ${coinData.name}?`,
      answer: formatParagraph(
        `The best wallet for ${coinData.name} is one that combines advanced security, ease of use, and support for multiple crypto assets. Cypherock X1 stands out by eliminating seed phrase backup requirements and decentralizing private keys for superior protection. By removing the need for traditional backups, Cypherock X1 ensures your digital assets remain protected from both online and physical threats, offering unmatched convenience and peace of mind for long-term storage. Additionally, the decentralized storage model drastically reduces single points of failure, safeguarding your keys from hacks, theft, or accidental damage. With Cypherock X1, you get the perfect blend of security, convenience, and multi-asset compatibility all in one place. Explore new ways to securely store, manage, and transact with your digital assets, leveraging the best of hardware and software solutions, all in a single, comprehensive device.`,
        4
      )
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
          of these, ensuring bank-grade security for your {coinData.name}.
        </p>
      )
    }
  ];

  return (
    <>
      {/* Coin Hero Section */}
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
              {/* Best Wallet For Paragraph */}
              <div
                className="coin-hero__desc"
                style={{ color: '#FFFFFF', lineHeight: '1.6' }}
              >
                {formatParagraphByLine(
                  `
                  Cypherock X1 is the answer – Say goodbye to seed phrase vulnerabilities and embrace a cold storage solution that eliminates single points of failure. Cypherock X1 enhances private key security by decentralizing it across multiple tamper resistant components – 4 X1 cards and 1 vault device.

                  To authorize a transaction, simply tap any one of the four X1 Cards on the X1 Vault device. This design ensures that even if one or two components are lost, your funds remain secure and accessible. Cypherock X1 supports over 9,000 digital assets across multiple networks.

                  By decentralizing private keys and eliminating the need for seed phrase backups, Cypherock X1 offers a robust and user-friendly solution for long-term crypto storage.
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
              <span>Get your Cypherock X1</span>
            </a>
          </div>
          <div className="coin-hero__logo-container--desktop">
            {coinData.image?.large && (
              <img alt={coinData.name} src={coinData.image.large} />
            )}
          </div>
        </section>
      </div>

      {/* Coin About Section */}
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
                          5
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
                    {coinData.market_cap_rank
                      ? coinData.market_cap_rank
                      : 'N/A'}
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
            <div
              className="coin-about__desc-container"
              style={{ position: 'relative', marginTop: '2rem' }}
            >
              <div
                className={`coin-description ${
                  isDescriptionExpanded ? 'expanded' : 'collapsed'
                }`}
                style={{
                  maxHeight: isDescriptionExpanded ? 'none' : '18em',
                  overflow: 'hidden',
                  transition: 'max-height 0.5s ease',
                  lineHeight: '1.6',
                  color: '#FFFFFF'
                }}
              >
                {description}
              </div>
              {(() => {
                // Calculate plain text length by stripping HTML tags
                const plainText = coinData.description?.en.replace(
                  /<[^>]+>/g,
                  ''
                );
                if (plainText && plainText.length > 500) {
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
                        bottom: '-1.5rem',
                        right: '0'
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

      {/* cySync Section */}
      <div className="coin-cysync__wrapper">
        <section className="coin-cysync__section">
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

      {/* Why Cypherock X1 is Best Section */}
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

      {/* Features Section */}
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

      {/* Coin FAQ Section */}
      <CoinFaq faqs={coinFaqs} />
    </>
  );
};

export default Coin;
