import React, { useState, useMemo, useEffect } from 'react';
import striptags from 'striptags';
import { Helmet } from 'react-helmet';
import { millify } from 'millify';
import CoinFaq from './coinFaq';

// --- useMediaQuery Hook ---
const useMediaQuery = query => {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const media = window.matchMedia(query);
    const updateMatches = () => setMatches(media.matches);
    updateMatches(); // Initial check
    media.addEventListener('change', updateMatches);
    return () => media.removeEventListener('change', updateMatches);
  }, [query]);
  return matches;
};
// --- End useMediaQuery Hook ---

const formatParagraph = (txt, group = 4) =>
  !txt
    ? null
    : striptags(txt)
        .split(/(?<=[.!?])\s+/)
        .reduce((acc, cur, i) => {
          const idx = Math.floor(i / group);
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

export default function Coin({ coin }) {
  if (!coin || !coin.name || !coin.symbol) {
    return <div>Loading coin data or coin data is incomplete...</div>;
  }

  // Normalize token name: always capitalize first letter, lowercase the rest
  const rawName = coin.name.toLowerCase();
  const tokenName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
  const tokenCode = coin.symbol.toUpperCase();

  const description = useMemo(
    () => formatParagraph(coin.description?.en || '', 4),
    [coin.description]
  );

  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(min-width: 769px) and (max-width: 991px)');
  const heroShouldStack = useMediaQuery('(max-width: 768px)');
  const isDesktop = !isMobile && !isTablet;
  const whyCypherockShouldStack = useMediaQuery('(max-width: 991px)');

  // --- Style definitions ---
  const primaryGoldGradient =
    'linear-gradient(90deg, #E9B873 0.19%, #FEDD8F 37.17%, #B78D51 100.19%)';
  const borderGoldGradient =
    'linear-gradient(90deg, #D8B871 0%, #F6E195 52%, #D8B871 100%)';
  const tableBorderColor = '#4A4540';

  const buttonTypography = {
    fontFamily: 'DM Sans',
    fontSize: '16px',
    fontStyle: 'normal',
    fontWeight: 700,
    lineHeight: 'normal',
    textDecoration: 'none'
  };

  const sectionContainerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: isMobile ? '0 24px' : '0 40px'
  };

  const learnMoreStyle = {
    display: 'inline-block',
    marginTop: '1rem',
    fontFamily: 'DM Sans',
    fontWeight: 400,
    color: 'rgb(233, 184, 115)',
    textDecoration: 'none',
    fontSize: isMobile ? '0.9rem' : isTablet ? '0.95rem' : '1rem'
  };

  // FIX 3: Style for the new inline links with a text gradient
  const inlineLinkStyle = {
    background: primaryGoldGradient,
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    color: 'transparent',
    textDecoration: 'none',
    fontWeight: 600
  };

  // --- Data definitions ---
  const faqs = [
    {
      question: `What is ${tokenName}?`,
      answer: striptags(coin.description?.en || '')
    },
    {
      question: `What is a ${tokenName} wallet?`,
      answer: `A ${tokenName} wallet is a digital or physical tool that stores your public and private keys. These keys are needed to access and control your crypto assets. The wallet doesn't store the actual coins but lets you interact with the blockchain. It’s the gateway to sending, receiving, and safeguarding your ${tokenName}.`
    },
    {
      question: `How to send ${tokenCode} to another ${tokenName} wallet?`,
      answer: `Open your ${tokenName} wallet and select “Send.” Paste or scan the recipient’s wallet address, enter the amount of ${tokenCode}, and confirm the transaction. Once confirmed, the recipient sees the funds in their wallet.`
    },
    {
      question: `How to receive ${tokenCode} in your ${tokenName} wallet?`,
      answer: `Go to the “Receive” section in your ${tokenName} wallet. Copy your wallet address or use the QR code. Share it with the sender. After the transaction is broadcast and confirmed on the blockchain, your wallet shows the updated balance of ${tokenCode}.`
    },
    {
      question: `What is a ${tokenName} wallet address?`,
      answer: `It’s a unique string of letters and numbers linked to your wallet’s public key. Others use this address to send you ${tokenCode}. Think of it like your crypto account number; it tells the network where to send the funds, but it doesn’t give access to your private key.`
    },
    {
      question: `How can I securely store my ${tokenName}?`,
      answer: `To securely store your ${tokenName}, consider using a hardware wallet like Cypherock X1. It splits your private key into five cryptographic parts across secure components, ensuring your funds stay safe even if you lose one, two, or even three parts.`
    },
    {
      question: 'Can I manage multiple cryptocurrencies in one wallet?',
      answer: `Yes, modern hardware wallets like Cypherock X1 support thousands of coins and tokens, including ${tokenName}. You can manage your entire crypto portfolio across multiple wallets and blockchains seamlessly.`
    },
    {
      question: `How can I recover ${tokenName} if I lose my wallet?`,
      answer: `With Cypherock X1, your private key is split into five secure parts. As long as you have two parts of the hardware components (an X1 Card or the X1 Vault), you can recover your ${tokenName} even if the other three parts are lost.`
    },
    {
      question:
        'What security features should I look for in a hardware wallet?',
      answer: `Look for tamper-proof smartcards, EAL6+ certification, offline verification, and decentralized key storage. Cypherock X1 offers all of these, ensuring bank-grade security for your ${tokenName}.`
    }
  ];
  const walletTypes = [
    {
      title: 'Centralized Exchange Solutions',
      text: `These are wallets you get by default when using platforms like Binance or Coinbase. They’re simple and beginner-friendly. But here’s the catch: the exchange holds your private keys. That means if the platform is hacked or goes bankrupt, you could lose all your ${tokenCode}. You’re not really in control; you’re trusting a third party.`,
      img: '/assets/images/coin/central.png'
    },
    {
      title: 'Software Wallet',
      text: `A software wallet is an app on your phone or computer. You control your keys, which gives you more ownership of your ${tokenName}. These wallets are fast and convenient. But they’re also connected to the internet, which makes them vulnerable to hacking, viruses, or phishing attacks.`,
      img: '/assets/images/coin/software.png'
    },
    {
      title: 'Paper Storage',
      text: `With a paper wallet, you print your private key and seed phrases on paper and keep it offline. It’s a low-cost, cold storage method. But paper can be damaged by water, fire, or even sunlight. If you lose or destroy it, your ${tokenName} is gone forever.`,
      img: '/assets/images/coin/paper.png'
    },
    {
      title: 'Hardware Wallet',
      text: `A hardware wallet is a physical device made just to store your crypto keys. It’s offline, so hackers can’t reach it. You sign transactions with the device, making it the safest choice for long-term holders. For example, the Cypherock X1 hardware wallet provides bank-grade security for your ${tokenName} wallet and seed phrase backup without any physical backup thanks to its decentralized architecture.`,
      img: '/assets/images/coin/hardware.png'
    }
  ];
  const features = [
    {
      title: `Bank Grade Security for Your ${tokenName} Wallet Seed Without Any Physical Backup`,
      img: '/assets/images/coin/bank.png',
      link: 'https://www.cypherock.com/features/no-backup',
      text: `Cypherock X1 eliminates seed phrase risks, waving goodbye to vulnerabilities and potential failures. No more metal backups or paper backups needed to secure your ${tokenCode}—we’ve redesigned security for your peace of mind.`
    },
    {
      title: `Cypherock Provides Decentralised Security for Your ${tokenCode} Wallet Private Key`,
      img: '/assets/images/coin/image-support.png',
      link: 'https://www.cypherock.com/features/decentralised-security',
      text: `Cypherock X1 hardware wallet decentralizes your ${tokenCode} wallet private keys to give you 10× more security. Your private keys are split into five parts cryptographically and housed in five tamper-resistant hardware components—four X1 Cards and one X1 Vault. Losing one or two components doesn’t mean losing funds!`
    },
    {
      title: `Use Cypherock X1 as a Seed Phrase Backup for Other Wallets`,
      img: '/assets/images/coin/maze.png',
      link: 'https://www.cypherock.com/wallet-backup',
      text: `You can import seed phrases from up to four wallets like MetaMask, Ledger, Trezor, and Trust Wallet into Cypherock X1. Use it as a secure seed phrase backup for your ${tokenName}. Sounds cool, right?`
    },
    {
      title: `Effortless ${tokenName} Portfolio Management with CySync Companion App`,
      img: '/assets/images/coin/portfolio.png',
      link: 'https://www.cypherock.com/portfolio-management',
      text: `Simplify your ${tokenName} journey with our user-friendly app CySync. Cypherock X1 is designed for both beginners and experts. Manage your ${tokenName} and other cryptocurrencies securely, all in one place, without ever exposing your private keys.`
    },
    {
      title: `Plan your ${tokenName} Inheritance, PIN, and Estate Recovery`,
      img: '/assets/images/coin/plan.png',
      link: 'https://www.cypherock.com/cypherock-cover',
      text: `With Cypherock, you can plan your ${tokenName} inheritance and estate recovery to keep your assets safe and accessible to your heirs. Set up a secure PIN and a recovery plan that doesn’t rely on fragile paper or metal backups. Even if some hardware components get lost or damaged, your beneficiaries can still access your ${tokenName} smoothly and safely.`
    },
    {
      title: 'Seamlessly Connect With dApps',
      img: '/assets/images/coin/security.png',
      link: 'https://www.cypherock.com/features#walletconnect',
      text: `Connect with your favorite DeFi dApps effortlessly. Cypherock X1 integrates flawlessly with WalletConnect, ensuring a smooth and secure ${tokenCode} wallet experience every time.`
    }
  ];
  // FIX 3: Updated card text to include styled links
  const whyCypherockCardsData = [
    {
      text: (
        <>
          <a
            href="https://www.cypherock.com/product/cypherock-x1"
            target="_blank"
            rel="noopener noreferrer"
            style={inlineLinkStyle}
          >
            Cypherock X1
          </a>{' '}
          is the highest rated {tokenName} hardware wallet by{' '}
          <a
            href="https://coinbureau.com/review/cypherock-review/"
            target="_blank"
            rel="noopener noreferrer"
            style={inlineLinkStyle}
          >
            Coin Bureau
          </a>
          , reimagining security with its revolutionary decentralized
          architecture that eliminates the fundamental vulnerabilities in
          traditional hardware wallets.
        </>
      ),
      imgSrc: '/assets/images/coin/coinbureau.svg'
    },
    {
      text: `Using advanced Shamir's Secret Sharing cryptography, it splits your private keys across five secure hardware components - X1 Vault and four X1 Cards with bank-grade EAL6+ secure elements - ensuring no single point of failure exists.`,
      imgSrc: '/assets/images/coin/centralize.png'
    },
    {
      text: (
        <>
          This{' '}
          <a
            href="https://www.cypherock.com/how-it-works"
            target="_blank"
            rel="noopener noreferrer"
            style={inlineLinkStyle}
          >
            distributed security model
          </a>{' '}
          provides 360° protection for your {tokenCode} against theft, loss, and
          physical attacks while completely eliminating the need for vulnerable
          seed phrase backups (you can always view seed phrases on the X1 Vault
          device by tapping any X1 Card and entering your PIN). Even if you lose
          up to three components, your crypto remains fully accessible.
        </>
      ),
      imgSrc: '/assets/images/coin/backup.png'
    }
  ];

  const renderCoinInfoCard = () => (
    <div
      style={{
        borderRadius: '12px',
        overflow: 'hidden',
        border: `1px solid ${tableBorderColor}`
      }}
    >
      <div
        style={{
          background: '#2B2926',
          padding: '20px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px'
        }}
      >
        {coin.image?.large && (
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '50%',
              backgroundColor: '#403434',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0
            }}
          >
            <img
              src={coin.image.large}
              alt={`${tokenName} logo`}
              style={{ width: '48px', height: '48px', objectFit: 'contain' }}
            />
          </div>
        )}
        <div style={{ textAlign: 'left', flexGrow: 1 }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              lineHeight: '1.2',
              color: 'rgba(139, 134, 127, 1)'
            }}
          >
            {tokenName} ({tokenCode})
          </div>
          <div
            style={{
              fontSize: 16,
              marginTop: '6px',
              lineHeight: '1.3',
              color: '#fff'
            }}
          >
            {`${
              coin.market_data?.current_price?.usd?.toFixed(isMobile ? 4 : 8) ??
              'N/A'
            } USD (${
              coin.market_data?.price_change_24h_in_currency?.usd?.toFixed(
                isMobile ? 2 : 5
              ) ?? 'N/A'
            } USD)`}
          </div>
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)'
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
        ].map(([label, val], idx, arr) => (
          <div
            key={label}
            style={{
              // FIX 1: Background color updated as requested
              backgroundColor: '#33312D',
              padding: '15px 4px',
              borderTop: `1px solid ${tableBorderColor}`,
              borderRight:
                !isMobile && idx < arr.length - 1
                  ? `1px solid ${tableBorderColor}`
                  : undefined,
              textAlign: 'center'
            }}
          >
            <div
              style={{
                fontSize: 14,
                color: '#8B867F',
                marginBottom: '4px'
              }}
            >
              {label}
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#FFFFFF' }}>
              {val}
            </div>
          </div>
        ))}
      </div>
      <div
        style={{
          background: '#2B2926',
          padding: '12px',
          textAlign: 'center',
          borderTop: `1px solid ${tableBorderColor}`
        }}
      >
        <span style={{ color: '#aaa', fontSize: '12px' }}>Powered by </span>
        <a
          href="https://www.coingecko.com/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: '#fff',
            fontSize: '12px',
            textDecoration: 'underline'
          }}
        >
          CoinGecko
        </a>
      </div>
    </div>
  );

  const seamlessDappsFeatureIndex = features.findIndex(f =>
    f.title.includes('Connect With dApps')
  );
  const newSectionBackgroundColor =
    seamlessDappsFeatureIndex !== -1 && seamlessDappsFeatureIndex % 2 === 0
      ? '#1a1919'
      : '#221F1B';

  return (
    <>
      <Helmet>
        <title>{`Best ${tokenName} wallet | Cypherock X1`}</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
        />
      </Helmet>
      {/* Top About Section */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#1a1919',
          paddingTop: isMobile ? '80px' : '120px',
          paddingBottom: isMobile ? '60px' : '104px'
        }}
      >
        <div style={sectionContainerStyle}>
          <h1
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: isMobile ? '24px' : '34px',
              lineHeight: '1.2',
              textAlign: 'center',
              background: primaryGoldGradient,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: isMobile ? '32px' : '48px'
            }}
          >
            Best {tokenName} Wallet
          </h1>
          {heroShouldStack ? (
            <>
              {/*<div style={{ width: '100%', marginBottom: '32px' }}>*/}
              {/*  {renderCoinInfoCard()}*/}
              {/*</div>*/}
              <div style={{ width: '100%', textAlign: 'center' }}>
                <h2
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: isMobile ? '24px' : '28px',
                    lineHeight: '1.2',
                    color: '#CCC4BE',
                    marginBottom: '16px'
                  }}
                >
                  Looking for the best {tokenName.toLowerCase()} wallet?
                </h2>
                <div
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 400,
                    fontSize: isMobile ? '18px' : '20px',
                    lineHeight: isMobile ? '26px' : '28px',
                    color: '#8B8682',
                    marginBottom: '32px',
                    textAlign: isMobile ? 'center' : 'left'
                  }}
                >
                  Cypherock X1 is the answer – Say goodbye to loss of crypto and
                  embrace a cold storage solution that eliminates single points
                  of failure. It enhances your {tokenName} wallet security by
                  decentralizing it across multiple tamper-resistant components:
                  four X1 Cards and one Vault device.
                  <br />
                  <br />
                  To authorize a transaction, simply tap any one of the four X1
                  Cards on the X1 Vault device. This design ensures that your
                  funds remain secure and accessible even if you lose up to
                  three components.
                  <br />
                  <br />
                  Cypherock X1 offers a robust and user-friendly solution for
                  long-term {tokenName} storage with over 18,000 coins and token
                  support across multiple networks.
                </div>
                <a
                  href="https://www.cypherock.com/product/cypherock-x1"
                  style={{
                    display: 'inline-block',
                    padding: '12px 24px',
                    background: primaryGoldGradient,
                    borderRadius: '8px',
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    color: '#000',
                    textDecoration: 'none'
                  }}
                >
                  Get your Cypherock X1
                </a>
              </div>
            </>
          ) : (
            <div
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                gap: '40px'
              }}
            >
              <div
                style={{ flex: '1 1 100%', width: '100%', textAlign: 'left' }}
              >
                <h2
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: '30px',
                    lineHeight: '1.2',
                    color: '#CCC4BE',
                    marginBottom: '16px'
                  }}
                >
                  Looking for the best {tokenName.toLowerCase()} wallet?
                </h2>
                <div
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 400,
                    fontSize: '20px',
                    lineHeight: '28px',
                    color: '#8B8682',
                    marginBottom: '32px'
                  }}
                >
                  Cypherock X1 is the answer – Say goodbye to loss of crypto and
                  embrace a cold storage solution that eliminates single points
                  of failure. It enhances your {tokenName} wallet security by
                  decentralizing it across multiple tamper-resistant components:
                  four X1 Cards and one Vault device.
                  <br />
                  <br />
                  To authorize a transaction, simply tap any one of the four X1
                  Cards on the X1 Vault device. This design ensures that your
                  funds remain secure and accessible even if you lose up to
                  three components.
                  <br />
                  <br />
                  Cypherock X1 offers a robust and user-friendly solution for
                  long-term {tokenName} storage with over 18,000 coins and token
                  support across multiple networks.
                </div>
                <a
                  href="https://www.cypherock.com/product/cypherock-x1"
                  style={{
                    display: 'inline-block',
                    padding: '12px 24px',
                    background: primaryGoldGradient,
                    borderRadius: '8px',
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    color: '#000',
                    textDecoration: 'none'
                  }}
                >
                  Get your Cypherock X1
                </a>
              </div>
              {/*<div style={{ flex: '1 1 40%', width: '100%' }}>*/}
              {/*  {renderCoinInfoCard()}*/}
              {/*</div>*/}
            </div>
          )}
        </div>
      </div>
      {/* “How to choose…” Section */}
      <div
        style={{
          width: '100%',
          background:
            'linear-gradient(103deg, #211C18 0%, #211A16 59.37%, #252219 100%)',
          paddingTop: isMobile ? '3rem' : '4rem',
          paddingBottom: isMobile ? '3rem' : '4rem'
        }}
      >
        <div style={sectionContainerStyle}>
          <h2
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: isMobile ? '20px' : isTablet ? '30px' : '40px',
              lineHeight: '1.2',
              textAlign: 'center',
              color: '#FFFFFF',
              marginBottom: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem'
            }}
          >
            How to choose the <strong>best {tokenName} wallet</strong>?
          </h2>
          {heroShouldStack ? (
            <>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  marginBottom: isMobile ? '2rem' : '2.5rem'
                }}
              >
                <div
                  style={{
                    backgroundColor: 'rgba(40, 35, 28, 1)',
                    borderRadius: '8px',
                    padding: '20px',
                    display: 'inline-block'
                  }}
                >
                  <img
                    src="/assets/images/coin/how-to-choose.png"
                    alt={`Guidance on choosing the best ${tokenName} wallet`}
                    style={{
                      maxWidth: isMobile ? '280px' : '320px',
                      width: '100%',
                      height: 'auto',
                      borderRadius: 8,
                      display: 'block'
                    }}
                  />
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <p
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 400,
                    fontSize: isMobile ? '18px' : '20px',
                    lineHeight: '1.5',
                    color: '#8B8682',
                    maxWidth: isTablet ? '700px' : 'none',
                    margin: isTablet ? '0 auto' : '0'
                  }}
                >
                  Choosing the best {tokenName} wallet comes down to how much
                  control and security you want. Some wallets are easy to use
                  but leave your crypto exposed. Others give you full control
                  but require more effort. Let’s break down the types of{' '}
                  {tokenName} wallets so you can find the one that fits your
                  needs.
                </p>
              </div>
            </>
          ) : (
            <section
              style={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '64px'
              }}
            >
              <div style={{ flex: '3 1 0%', textAlign: 'left' }}>
                <p
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 400,
                    fontSize: '20px',
                    lineHeight: '1.4',
                    color: '#8B8682'
                  }}
                >
                  Choosing the best {tokenName} wallet comes down to how much
                  control and security you want. Some wallets are easy to use
                  but leave your crypto exposed. Others give you full control
                  but require more effort. Let’s break down the types of{' '}
                  {tokenName} wallets so you can find the one that fits your
                  needs.
                </p>
              </div>
              <div
                style={{
                  flex: '2 1 0%',
                  display: 'flex',
                  justifyContent: 'flex-end',
                  width: '100%'
                }}
              >
                <img
                  src="/assets/images/coin/how-to-choose.png"
                  alt={`Guidance on choosing the best ${tokenName} wallet`}
                  style={{
                    maxWidth: '350px',
                    width: '100%',
                    height: 'auto',
                    borderRadius: 8
                  }}
                />
              </div>
            </section>
          )}
        </div>
      </div>
      {/* Types of Wallets */}
      {/*  <div
        style={{
          width: '100%',
          backgroundColor: '#161211',
          paddingTop: isMobile ? '2rem' : isTablet ? '3rem' : '4rem',
          paddingBottom: isMobile ? '2rem' : isTablet ? '3rem' : '4rem'
        }}
      >
        <div style={sectionContainerStyle}>
          <h3
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: isMobile ? '20px' : isTablet ? '2rem' : '2.25rem',
              lineHeight: '1.2',
              textAlign: 'center',
              color: '#FFFFFF',
              marginBottom: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem'
            }}
          >
            Types of {tokenName} wallets
          </h3>
          <div
            style={{
              maxWidth: '960px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: isMobile ? '24px' : isTablet ? '28px' : '32px'
            }}
          >
            {walletTypes.map((w, i) => (
              <div
                key={w.title}
                style={{
                  display: 'flex',
                  flexDirection: heroShouldStack
                    ? 'column'
                    : i % 2 === 0
                    ? 'row'
                    : 'row-reverse',
                  backgroundColor: '#201B19',
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: heroShouldStack ? '100%' : '200px',
                    height: 'auto',
                    alignSelf: 'stretch',
                    padding: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <img
                    src={w.img}
                    alt={w.title}
                    style={
                      heroShouldStack
                        ? {
                            width: '100%',
                            height: 'auto',
                            display: 'block'
                          }
                        : {
                            maxWidth: '100%',
                            maxHeight: '100%',
                            width: 'auto',
                            height: 'auto',
                            objectFit: 'contain',
                            display: 'block'
                          }
                    }
                  />
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: heroShouldStack ? '24px' : '32px',
                    textAlign: heroShouldStack ? 'center' : 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 700,
                      fontSize: isMobile
                        ? '20px'
                        : isTablet
                        ? '1.5rem'
                        : '1.75rem',
                      color: '#FFFFFF',
                      marginBottom: '12px'
                    }}
                  >
                    {w.title}
                  </h4>
                  <p
                    style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 400,
                      fontSize: isMobile
                        ? '1rem'
                        : isTablet
                        ? '1.05rem'
                        : '1.125rem',
                      color: '#8B8682',
                      lineHeight: '1.6',
                      maxWidth: heroShouldStack && isTablet ? '80%' : 'none',
                      margin: heroShouldStack && isTablet ? '0 auto' : '0'
                    }}
                  >
                    {w.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: 'center',
              marginTop: isMobile ? 40 : isTablet ? 50 : 60
            }}
          >
            <a
              href="https://www.cypherock.com/product/cypherock-x1"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: primaryGoldGradient,
                borderRadius: '8px',
                fontFamily: 'DM Sans',
                fontWeight: 700,
                color: '#000',
                textDecoration: 'none',
                fontSize: '16px',
                lineHeight: 'normal'
              }}
            >
              Explore Plans
            </a>
          </div>
        </div>
      </div> */}
      // Find this section in your code (around line 600-700) and replace it:
      {/* Types of Wallets */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#161211',
          paddingTop: isMobile ? '2rem' : isTablet ? '3rem' : '4rem',
          paddingBottom: isMobile ? '2rem' : isTablet ? '3rem' : '4rem'
        }}
      >
        <div style={sectionContainerStyle}>
          <h3
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: isMobile ? '20px' : isTablet ? '2rem' : '2.25rem',
              lineHeight: '1.2',
              textAlign: 'center',
              color: '#FFFFFF',
              marginBottom: isMobile ? '2rem' : isTablet ? '2.5rem' : '3rem'
            }}
          >
            Types of {tokenName} wallets
          </h3>
          <div
            style={{
              maxWidth: '960px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: 'column',
              gap: isMobile ? '24px' : isTablet ? '28px' : '32px'
            }}
          >
            {walletTypes.map((w, i) => (
              <div
                key={w.title}
                style={{
                  display: 'flex',
                  flexDirection: heroShouldStack
                    ? 'column'
                    : i % 2 === 0
                    ? 'row'
                    : 'row-reverse',
                  backgroundColor: '#201B19',
                  borderRadius: '16px',
                  overflow: 'hidden'
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: heroShouldStack ? '100%' : '200px',
                    height: 'auto',
                    alignSelf: 'stretch',
                    // REMOVED padding: 0, - this was causing margins
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    // ADD these new styles to remove margins and round corners:
                    padding: 0,
                    margin: 0,
                    borderRadius: heroShouldStack
                      ? '16px 16px 0 0' // Only top corners rounded on mobile
                      : i % 2 === 0
                      ? '16px 0 0 16px' // Left corners rounded for even items
                      : '0 16px 16px 0' // Right corners rounded for odd items
                  }}
                >
                  <img
                    src={w.img}
                    alt={w.title}
                    style={
                      heroShouldStack
                        ? {
                            width: '100%',
                            height: 'auto',
                            display: 'block',
                            // ADD these for mobile:
                            borderRadius: '16px 16px 0 0',
                            objectFit: 'cover'
                          }
                        : {
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover', // Changed from 'contain' to 'cover'
                            display: 'block',
                            // ADD border radius for desktop:
                            borderRadius:
                              i % 2 === 0
                                ? '16px 0 0 16px' // Left corners for even items
                                : '0 16px 16px 0' // Right corners for odd items
                          }
                    }
                  />
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: heroShouldStack ? '24px' : '32px',
                    textAlign: heroShouldStack ? 'center' : 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}
                >
                  <h4
                    style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 700,
                      fontSize: isMobile
                        ? '20px'
                        : isTablet
                        ? '1.5rem'
                        : '1.75rem',
                      color: '#FFFFFF',
                      marginBottom: '12px'
                    }}
                  >
                    {w.title}
                  </h4>
                  <p
                    style={{
                      fontFamily: 'DM Sans',
                      fontWeight: 400,
                      fontSize: isMobile
                        ? '1rem'
                        : isTablet
                        ? '1.05rem'
                        : '1.125rem',
                      color: '#8B8682',
                      lineHeight: '1.6',
                      maxWidth: heroShouldStack && isTablet ? '80%' : 'none',
                      margin: heroShouldStack && isTablet ? '0 auto' : '0'
                    }}
                  >
                    {w.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              textAlign: 'center',
              marginTop: isMobile ? 40 : isTablet ? 50 : 60
            }}
          >
            <a
              href="https://www.cypherock.com/product/cypherock-x1"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: primaryGoldGradient,
                borderRadius: '8px',
                fontFamily: 'DM Sans',
                fontWeight: 700,
                color: '#000',
                textDecoration: 'none',
                fontSize: '16px',
                lineHeight: 'normal'
              }}
            >
              Explore Plans
            </a>
          </div>
        </div>
      </div>
      {/* Why Cypherock Section */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#221F1B',
          paddingTop: isMobile ? '3rem' : '4rem',
          paddingBottom: isMobile ? '3rem' : '4rem'
        }}
      >
        <div style={{ ...sectionContainerStyle, textAlign: 'center' }}>
          <h2
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: isMobile ? '24px' : '34px',
              color: '#FFFFFF',
              marginBottom: isMobile ? '2.5rem' : isTablet ? '3rem' : '4rem'
            }}
          >
            Why is Cypherock the best {tokenName} wallet?
          </h2>
          <div
            style={{
              display: 'flex',
              flexDirection: whyCypherockShouldStack ? 'column' : 'row',
              alignItems: whyCypherockShouldStack ? 'center' : 'stretch',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '40px',
              marginBottom: isMobile ? '60px' : isTablet ? '70px' : '80px',
              width: '100%'
            }}
          >
            {whyCypherockCardsData.map((card, j) => {
              const cardImageStyle = {
                width: '250px',
                height: '250px',
                objectFit: 'contain',
                display: 'block'
              };

              return (
                <div
                  key={j}
                  style={{
                    borderRadius: 16,
                    overflow: 'hidden',
                    width: whyCypherockShouldStack
                      ? '100%'
                      : 'calc(33.333% - 27px)',
                    maxWidth: whyCypherockShouldStack ? '600px' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                    margin: 0
                  }}
                >
                  <div
                    style={{
                      backgroundColor: '#25211E',
                      padding: '24px 16px 0 16px',
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      height: '280px'
                    }}
                  >
                    <img
                      src={card.imgSrc}
                      alt={`Cypherock X1 feature illustration - Card ${j + 1}`}
                      style={cardImageStyle}
                    />
                  </div>
                  <div
                    style={{
                      backgroundColor: '#1D1914',
                      padding: '24px',
                      flexGrow: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'center'
                    }}
                  >
                    <p
                      style={{
                        fontFamily: 'DM Sans',
                        fontWeight: 400,
                        fontSize: isMobile ? '0.9rem' : '1rem',
                        color: '#8B8682',
                        textAlign: 'center',
                        lineHeight: '1.6',
                        margin: 0
                      }}
                    >
                      {card.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <p
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 400,
              fontSize: isMobile ? '1rem' : isTablet ? '1.05rem' : '1.125rem',
              color: '#FFFFFF',
              lineHeight: '1.6',
              maxWidth: '800px',
              margin: '0 auto 50px auto',
              textAlign: 'center'
            }}
          >
            If you want long-term {tokenName} wallet security, Cypherock offers
            a smart, simple solution. You don’t just store your {tokenName}. You
            protect it like a pro!
          </p>
          <div
            style={{
              display: 'inline-block',
              padding: '1px',
              background: borderGoldGradient,
              borderRadius: '8px'
            }}
          >
            <a
              href="https://www.cypherock.com/features#features__comparion-section"
              style={{
                display: 'block',
                padding: '11px 31px',
                backgroundColor: '#221F1B',
                borderRadius: '7px',
                ...buttonTypography,
                // FIX 2: Text color is solid, not gradient-filled
                color: '#E0B36A'
              }}
            >
              See the full comparison
            </a>
          </div>
        </div>
      </div>
      {/* CySync Section */}
      <div
        style={{
          width: '100%',
          backgroundColor: '#25211E',
          paddingTop: isMobile ? '3rem' : '4rem',
          paddingBottom: isMobile ? '3rem' : '4rem'
        }}
      >
        <div style={{ ...sectionContainerStyle, textAlign: 'center' }}>
          <h2
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: isMobile ? '18px' : isTablet ? '28px' : '40px',
              color: '#FFFFFF',
              marginBottom: '1.5rem'
            }}
          >
            Buy, Manage, Swap and Track Your {tokenName} Effortlessly
          </h2>
          <div style={{ maxWidth: '900px', margin: '0 auto 2.5rem' }}>
            <p
              style={{
                fontFamily: 'DM Sans',
                fontWeight: 400,
                fontSize: isMobile ? '1rem' : isTablet ? '1.05rem' : '1.125rem',
                color: '#8B8682',
                lineHeight: '1.6',
                margin: '0 0 1.5rem'
              }}
            >
              Managing your {tokenName} shouldn’t feel like a full-time job.
              With Cypherock X1 and the CySync app, it’s simple.
            </p>
            <p
              style={{
                fontFamily: 'DM Sans',
                fontWeight: 400,
                fontSize: isMobile ? '1rem' : isTablet ? '1.05rem' : '1.125rem',
                color: '#8B8682',
                lineHeight: '1.6',
                margin: '0 0 1.5rem'
              }}
            >
              CySync is the companion app that connects you with Cypherock X1.
              It brings everything you need to one place, without putting your
              keys at risk. You can check your balance, track transactions, and
              manage your entire portfolio without exposing your private keys.
            </p>
            <p
              style={{
                fontFamily: 'DM Sans',
                fontWeight: 400,
                fontSize: isMobile ? '1rem' : isTablet ? '1.05rem' : '1.125rem',
                color: '#8B8682',
                lineHeight: '1.6',
                margin: '0'
              }}
            >
              Users can also use it as a {tokenName} wallet tracker and stay
              updated on their holdings in real time. CySync also works as a{' '}
              {tokenCode} portfolio tracker to give a clear picture of your
              assets across all supported wallets. Whether you’re buying,
              holding, or trading {tokenName}, CySync gives you full control.
              All your transactions can be verified offline using the X1 Vault
              device. That means your {tokenCode} stays safe, no matter what.
            </p>
          </div>
          <img
            src="/assets/images/portfolio-management/app.svg"
            alt="CySync App interface"
            style={{
              display: 'block',
              margin: '0 auto 2.5rem auto',
              maxWidth: '100%',
              width: isMobile ? '90%' : isTablet ? '80%' : '700px'
            }}
          />
          <img
            src="/assets/images/get-started/supported-stripe.svg"
            alt="Supported platforms for CySync"
            style={{
              display: 'block',
              margin: '0 auto 2.5rem auto',
              maxWidth: '100%',
              width: isMobile ? '90%' : isTablet ? '70%' : '600px'
            }}
          />
          <div
            style={{
              display: 'inline-block',
              padding: '1px',
              background: borderGoldGradient,
              borderRadius: '8px'
            }}
          >
            <a
              href="/get-started"
              style={{
                display: 'block',
                padding: '11px 31px',
                backgroundColor: '#25211E',
                borderRadius: '7px',
                ...buttonTypography,
                color: '#E0B36A'
              }}
            >
              Get Started
            </a>
          </div>
        </div>
      </div>
      {/* Feature Tiles (alternating) */}
      {features.map((f, i) => (
        <div
          key={f.title}
          style={{
            width: '100%',
            backgroundColor: i % 2 === 0 ? '#1a1919' : '#221F1B',
            paddingTop: isMobile ? '2rem' : isTablet ? '3rem' : '4rem',
            paddingBottom: isMobile ? '2rem' : isTablet ? '3rem' : '4rem'
          }}
        >
          <div style={sectionContainerStyle}>
            <section
              style={{
                display: 'flex',
                flexDirection: heroShouldStack
                  ? 'column'
                  : i % 2 === 0
                  ? 'row-reverse'
                  : 'row',
                alignItems: 'center',
                gap: isMobile ? '1.5rem' : isTablet ? '2rem' : '2.5rem'
              }}
            >
              <div
                style={{
                  flex: heroShouldStack ? '0 0 auto' : '1 1 40%',
                  maxWidth: heroShouldStack
                    ? isMobile
                      ? '300px'
                      : '350px'
                    : '450px',
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center'
                }}
              >
                <img
                  src={f.img}
                  alt={f.title}
                  style={{
                    borderRadius: 8,
                    width: '100%',
                    maxWidth: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>
              <div
                style={{
                  flex: heroShouldStack ? '1 1 auto' : '1 1 60%',
                  textAlign: heroShouldStack ? 'center' : 'left'
                }}
              >
                <h3
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: isMobile
                      ? '18px'
                      : isTablet
                      ? '1.25rem'
                      : '1.5rem',
                    color: '#FFFFFF',
                    marginBottom: '1rem'
                  }}
                >
                  {f.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 400,
                    fontSize: isMobile
                      ? '0.9rem'
                      : isTablet
                      ? '0.95rem'
                      : '1rem',
                    color: '#8B8682',
                    lineHeight: '1.6'
                  }}
                >
                  {f.text}
                </p>
                {f.link &&
                  !f.title.includes('Seamlessly Connect With dApps') && (
                    <a
                      href={f.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={learnMoreStyle}
                    >
                      Learn more…
                    </a>
                  )}
              </div>
            </section>
          </div>
        </div>
      ))}
      {/* New Section for "See full list of features" button */}
      <div
        style={{
          width: '100%',
          backgroundColor: newSectionBackgroundColor,
          paddingTop: isMobile ? '2.5rem' : isTablet ? '3rem' : '4rem',
          paddingBottom: isMobile ? '2.5rem' : isTablet ? '3.5rem' : '5rem',
          textAlign: 'center'
        }}
      >
        <div style={sectionContainerStyle}>
          <div
            style={{
              display: 'inline-block',
              padding: '1px',
              background: borderGoldGradient,
              borderRadius: '8px'
            }}
          >
            <a
              href="https://www.cypherock.com/features"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                padding: '11px 31px',
                backgroundColor: newSectionBackgroundColor,
                borderRadius: '7px',
                ...buttonTypography,
                color: '#E0B36A'
              }}
            >
              See full list of features
            </a>
          </div>
        </div>
      </div>
      <CoinFaq faqs={faqs} />
    </>
  );
}
