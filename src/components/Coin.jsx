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
    : txt
        .split(/(?<=[.!?])\s+/)
        .reduce((acc, cur, i) => {
          const idx = Math.floor(i / group);
          acc[idx] = acc[idx] ? `${acc[idx]} ${cur}` : cur;
          return acc;
        }, [])
        .map((p, i) => <p key={i} dangerouslySetInnerHTML={{ __html: p }} />);

// Note: formatByLine is defined but not used in this component.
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

export default function Coin({ coin }) {
  // const [expand, setExpand] = useState(false); // Unused
  const description = useMemo(
    () => formatParagraph(coin.description?.en || '', 4),
    [coin.description]
  );

  const isMobile = useMediaQuery('(max-width: 768px)');

  if (!coin || !coin.name || !coin.symbol) {
    return <div>Loading coin data or coin data is incomplete...</div>;
  }

  const faqs = [
    {
      question: `What is ${coin.name}?`,
      answer: striptags(coin.description?.en || '')
    },
    {
      question: `What is a ${coin.name} wallet?`,
      answer: `A ${coin.name} wallet is a digital or physical tool that stores your public and private keys. These keys are needed to access and control your crypto assets. The wallet doesn't store the actual coins but lets you interact with the blockchain. It’s the gateway to sending, receiving, and safeguarding your ${coin.name}.`
    },
    {
      question: `How to send ${coin.name} to another ${coin.name} wallet?`,
      answer: `Open your ${
        coin.name
      } wallet and select “Send.” Paste or scan the recipient’s wallet address, enter the amount of ${coin.symbol.toUpperCase()}, and confirm the transaction. Once confirmed, the recipient sees the funds in their wallet.`
    },
    {
      question: `How to receive ${coin.name} in your ${coin.name} wallet?`,
      answer: `Go to the “Receive” section in your ${coin.name} wallet. Copy your wallet address or use the QR code. Share it with the sender. After the transaction is broadcast and confirmed on the blockchain, your wallet shows the updated balance.`
    },
    {
      question: `What is a ${coin.name} wallet address?`,
      answer: `It’s a unique string of letters and numbers linked to your wallet’s public key. Others use this address to send you ${coin.name}. Think of it like your crypto account number; it tells the network where to send the funds, but it doesn’t give access to your private key.`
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
      question: `How can I recover ${coin.name} if I lose my wallet?`,
      answer: `With Cypherock X1, your private key is split into five secure parts. As long as you have two parts of the hardware components (an X1 Card or the X1 Vault), you can recover your ${coin.name} even if the other three parts are lost.`
    },
    {
      question:
        'What security features should I look for in a hardware wallet?',
      answer: `Look for tamper-proof smartcards, EAL6+ certification, offline verification, and decentralized key storage. Cypherock X1 offers all of these, ensuring bank-grade security for your ${coin.name}.`
    }
  ];

  const walletTypes = [
    {
      title: 'Centralized Exchange Solutions',
      text: `These are wallets you get by default when using platforms like Binance or Coinbase. They’re simple and beginner-friendly. But here’s the catch: the exchange holds your private keys. That means if the platform is hacked or goes bankrupt, you could lose all your ${coin.name}. You’re not really in control; you’re trusting a third party.`,
      img: '/assets/images/coin/central.png'
    },
    {
      title: 'Software Wallet',
      text: `A software wallet is an app on your phone or computer. You control your keys, which gives you more ownership of your ${coin.name}. These wallets are fast and convenient. But they’re also connected to the internet, which makes them vulnerable to hacking, viruses, or phishing attacks.`,
      img: '/assets/images/coin/software.png'
    },
    {
      title: 'Paper Storage',
      text: `With a paper wallet, you print your private key and seed phrases on paper and keep it offline. It’s a low-cost, cold storage method. But paper can be damaged by water, fire, or even sunlight. If you lose or destroy it, your ${coin.name} is gone forever.`,
      img: '/assets/images/coin/paper.png'
    },
    {
      title: 'Hardware Wallet',
      text: `A hardware wallet is a physical device made just to store your crypto keys. It’s offline, so hackers can’t reach it. You sign transactions with the device, making it the safest choice for long-term holders. For example, the Cypherock X1 hardware wallet provides bank-grade security for your ${coin.name} wallet and seed phrase backup without any physical backup thanks to its decentralized architecture.`,
      img: '/assets/images/coin/hardware.png'
    }
  ];

  const features = [
    {
      title: `Bank Grade Security for Your ${coin.name} Wallet Seed Without Any Physical Backup`,
      img: '/assets/images/coin/bank.png',
      link: 'https://www.cypherock.com/features/no-backup',
      text: `Cypherock X1 eliminates seed phrase risks, waving goodbye to vulnerabilities and potential failures. No more metal backups or paper backups needed to secure your ${coin.name}—we’ve redesigned security for your peace of mind.`
    },
    {
      title: `Cypherock Provides Decentralised Security for Your ${coin.name} Wallet Private Key`,
      img: '/assets/images/coin/image-support.png',
      link: 'https://www.cypherock.com/features/decentralised-security',
      text: `Cypherock X1 hardware wallet decentralizes your ${coin.name} wallet private keys to give you 10× more security. Your private keys are split into five parts cryptographically and housed in five tamper-resistant hardware components—four X1 Cards and one X1 Vault. Losing one or two components doesn’t mean losing funds!`
    },
    {
      title: `Use Cypherock X1 as a Seed Phrase Backup for Other Wallets`,
      img: '/assets/images/coin/maze.png',
      link: 'https://www.cypherock.com/wallet-backup',
      text: `You can import seed phrases from up to four wallets like MetaMask, Ledger, Trezor, and Trust Wallet into Cypherock X1. Use it as a secure seed phrase backup for your ${coin.name}. Sounds cool, right?`
    },
    {
      title: `Effortless ${coin.name} Portfolio Management with CySync Companion App`,
      img: '/assets/images/coin/portfolio.png',
      link: 'https://www.cypherock.com/portfolio-management',
      text: `Simplify your ${coin.name} journey with our user-friendly app CySync. Cypherock X1 is designed for both beginners and experts. Manage your ${coin.name} and other cryptocurrencies securely, all in one place, without ever exposing your private keys.`
    },
    {
      title: `Plan your ${coin.name} Inheritance, PIN, and Estate Recovery`,
      img: '/assets/images/coin/plan.png',
      link: 'https://www.cypherock.com/cypherock-cover',
      text: `With Cypherock, you can plan your ${coin.name} inheritance and estate recovery to keep your assets safe and accessible to your heirs. Set up a secure PIN and a recovery plan that doesn’t rely on fragile paper or metal backups. Even if some hardware components get lost or damaged, your beneficiaries can still access your ${coin.name} smoothly and safely.`
    },
    {
      title: 'Seamlessly Connect With dApps',
      img: '/assets/images/coin/security.png',
      link: 'https://www.cypherock.com/features#walletconnect',
      text: `Connect with your favorite DeFi dApps effortlessly. Cypherock X1 integrates flawlessly with WalletConnect, ensuring a smooth and secure ${coin.name} wallet experience every time.`
    }
  ];

  // --- MODIFIED SECTION DATA ---
  const whyCypherockCardsData = [
    {
      text: `Cypherock X1 is the highest rated ${coin.name} hardware wallet by Coin Bureau, reimagining security with its revolutionary decentralized architecture that eliminates the fundamental vulnerabilities in traditional hardware wallets.`,
      imgSrc: '/assets/images/coin/coinbureau.svg' // Original image for the first card
    },
    {
      text: "Using advanced Shamir's Secret Sharing cryptography, it splits your private keys across five secure hardware components - X1 Vault and four X1 Cards with bank-grade EAL6+ secure elements - ensuring no single point of failure exists.",
      imgSrc: '/assets/images/coin/centralize.svg' // New image for the second card
    },
    {
      text: `This distributed security model provides 360° protection for your ${coin.name} against theft, loss, and physical attacks while completely eliminating the need for vulnerable seed phrase backups (you can always view seed phrases on the X1 vault device by tapping any X1 Card and entering your PIN). Even if you lose up to three components, your crypto remains fully accessible.`,
      imgSrc: '/assets/images/coin/backup.png' // New image for the third card
    }
  ];
  // --- END MODIFIED SECTION DATA ---

  return (
    <>
      <Helmet>
        <title>{`Best Wallet for ${coin.name} | Cypherock X1`}</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
        />
      </Helmet>

      {/* Top About Section */}
      <div
        style={{
          backgroundColor: '#1a1919',
          padding: isMobile ? '100px 20px' : '200px 156px'
        }}
      >
        <h1
          style={{
            fontFamily: 'DM Sans',
            fontWeight: 700,
            fontSize: isMobile ? '2.5rem' : '3rem',
            lineHeight: '100%',
            textAlign: 'center',
            background:
              'linear-gradient(90deg, #E9B873 0.19%, #FEDD8F 37.17%, #B78D51 100.19%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: isMobile ? '32px' : '48px'
          }}
        >
          Best {coin.name} Wallet
        </h1>
        <div
          style={{
            display: 'flex',
            flexDirection: isMobile ? 'column' : 'row',
            flexWrap: 'wrap',
            alignItems: isMobile ? 'center' : 'flex-start',
            gap: '40px'
          }}
        >
          <div
            style={{
              flex: isMobile ? '1 1 100%' : '1 1 600px',
              width: isMobile ? '100%' : undefined,
              textAlign: isMobile ? 'center' : 'left'
            }}
          >
            <h2
              style={{
                fontFamily: 'DM Sans',
                fontWeight: 700,
                fontSize: isMobile ? '24px' : '30px',
                lineHeight: '100%',
                color: '#FFFFFF',
                marginBottom: '16px'
              }}
            >
              Looking for the best {coin.name?.toLowerCase()} wallet?
            </h2>
            <div
              style={{
                fontFamily: 'DM Sans',
                fontWeight: 400,
                fontSize: isMobile ? '18px' : '20px',
                lineHeight: isMobile ? '26px' : '28px',
                color: '#8B8682',
                marginBottom: '32px'
              }}
            >
              Cypherock X1 is the answer – Say goodbye to loss of crypto and
              embrace a cold storage solution that eliminates single points of
              failure. It enhances your {coin.name} wallet security by
              decentralizing it across multiple tamper-resistant components:
              four X1 Cards and one Vault device.
              <br />
              <br />
              To authorize a transaction, simply tap any one of the four X1
              Cards on the X1 Vault device. This design ensures that your funds
              remain secure and accessible even if you lose up to three
              components.
              <br />
              <br />
              Cypherock X1 offers a robust and user-friendly solution for
              long-term {coin.name} storage with over 18,000 coins and token
              support across multiple networks.
            </div>
            <a
              href="https://www.cypherock.com/product/cypherock-x1"
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                backgroundColor: '#E0B36A',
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
          <div
            style={{
              flex: isMobile ? '1 1 100%' : '1 1 400px',
              width: isMobile ? '100%' : undefined,
              marginTop: isMobile ? '40px' : '0'
            }}
          >
            <div
              style={{
                background: '#1c1c1c',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 0 0 1px #242424'
              }}
            >
              <div
                style={{
                  background: '#2B2926',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: isMobile ? 'column' : 'row',
                  alignItems: 'center',
                  gap: '16px'
                }}
              >
                {coin.image?.large && (
                  <img
                    src={coin.image.large}
                    alt={`${coin.name} logo`}
                    style={{
                      width: 64,
                      height: 64,
                      marginBottom: isMobile ? '10px' : '0',
                      flexShrink: 0
                    }}
                  />
                )}
                <div
                  style={{
                    color: '#fff',
                    textAlign: isMobile ? 'center' : 'left',
                    width: isMobile ? '100%' : 'auto'
                  }}
                >
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 600,
                      lineHeight: '1.2',
                      textAlign: 'center'
                    }}
                  >
                    {coin.name} ({coin.symbol?.toUpperCase()})
                  </div>
                  <div
                    style={{
                      fontSize: 18,
                      marginTop: '8px',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      textAlign: 'center',
                      lineHeight: '1.3'
                    }}
                  >
                    {`${
                      coin.market_data?.current_price?.usd?.toFixed(
                        isMobile ? 4 : 8
                      ) ?? 'N/A'
                    } $ USD (${
                      coin.market_data?.price_change_24h_in_currency?.usd?.toFixed(
                        isMobile ? 2 : 5
                      ) ?? 'N/A'
                    } $)`}
                  </div>
                </div>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(3,1fr)',
                  textAlign: 'center'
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
                      backgroundColor: '#4A4540',
                      padding: '20px 4px',
                      borderRight:
                        !isMobile && idx < arr.length - 1
                          ? '1px solid #242424'
                          : undefined,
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
                style={{
                  background: '#2B2926',
                  padding: '12px',
                  textAlign: 'center'
                }}
              >
                <span style={{ color: '#aaa' }}>Powered by </span>
                <a
                  href="https://www.coingecko.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#fff' }}
                >
                  CoinGecko
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* “How to choose…” Section */}
      <div
        style={{
          background:
            'linear-gradient(103deg, #211C18 0%, #211A16 59.37%, #252219 100%)',
          padding: isMobile ? '3rem 1rem' : '4rem 1rem'
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto'
          }}
        >
          <h2
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: isMobile ? '32px' : '40px',
              lineHeight: '100%',
              textAlign: 'center',
              color: '#FFFFFF',
              marginBottom: isMobile ? '2rem' : '3rem'
            }}
          >
            How to choose the <strong>best {coin.name} wallet</strong>?
          </h2>
          <section
            style={{
              display: 'flex',
              flexDirection: isMobile ? 'column' : 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: isMobile ? '32px' : '64px'
            }}
          >
            <div
              style={{
                flex: isMobile ? '1 1 100%' : '3 1 0%',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              <p
                style={{
                  fontFamily: 'DM Sans',
                  fontWeight: 400,
                  fontSize: isMobile ? '18px' : '20px',
                  lineHeight: isMobile ? '1.5' : '1.4',
                  color: '#8B8682'
                }}
              >
                Choosing the best {coin.name} wallet comes down to how much
                control and security you want. Some wallets are easy to use but
                leave your crypto exposed. Others give you full control but
                require more effort. Let’s break down the types of {coin.name}{' '}
                wallets so you can find the one that fits your needs.
              </p>
            </div>
            <div
              style={{
                flex: isMobile ? '1 1 100%' : '2 1 0%',
                display: 'flex',
                justifyContent: isMobile ? 'center' : 'flex-end',
                width: '100%'
              }}
            >
              <img
                src="/assets/images/coin/how-to-choose.png"
                alt={`Guidance on choosing the best ${coin.name} wallet`}
                style={{
                  maxWidth: isMobile ? '80%' : '350px',
                  width: '100%',
                  height: 'auto',
                  borderRadius: 8
                }}
              />
            </div>
          </section>
        </div>
      </div>

      {/* Types of Wallets */}
      <div
        style={{
          backgroundColor: '#161211',
          padding: isMobile ? '2rem 1rem' : '4rem 1rem'
        }}
      >
        <h3
          style={{
            fontFamily: 'DM Sans',
            fontWeight: 700,
            fontSize: isMobile ? '1.75rem' : '2.25rem',
            lineHeight: '1.2',
            textAlign: 'center',
            color: '#FFFFFF',
            marginBottom: isMobile ? '2rem' : '3rem'
          }}
        >
          Types of {coin.name} wallets
        </h3>
        <div
          style={{
            maxWidth: '960px',
            margin: '0 auto'
          }}
        >
          {walletTypes.map((w, i) => (
            <div
              key={w.title}
              style={{
                display: 'flex',
                flexDirection: isMobile
                  ? 'column'
                  : i % 2 === 0
                  ? 'row'
                  : 'row-reverse',
                backgroundColor: '#201B19',
                borderRadius: '16px',
                padding: '32px',
                gap: isMobile ? '20px' : '40px',
                alignItems: 'center',
                marginTop: '32px',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              <img
                src={w.img}
                alt={w.title}
                style={{
                  width: isMobile ? '100px' : '140px',
                  height: isMobile ? '100px' : '140px',
                  borderRadius: '8px',
                  marginBottom: isMobile ? '16px' : 0,
                  flexShrink: 0
                }}
              />
              <div style={{ flex: 1 }}>
                <h4
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    fontSize: isMobile ? '1.25rem' : '1.75rem',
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
                    fontSize: isMobile ? '1rem' : '1.125rem',
                    color: '#8B8682',
                    lineHeight: '1.6'
                  }}
                >
                  {w.text}
                </p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: isMobile ? 40 : 60 }}>
          <a
            href="/plans"
            style={{
              display: 'inline-block',
              padding: '12px 32px',
              borderRadius: 8,
              background: 'linear-gradient(90deg, #E0B36A 0%, #CFA15F 100%)',
              color: '#000',
              fontFamily: 'DM Sans',
              fontWeight: 700,
              textDecoration: 'none',
              fontSize: isMobile ? '1rem' : '1.125rem'
            }}
          >
            Explore Plans
          </a>
        </div>
      </div>

      {/* --- MODIFIED Why Cypherock SECTION --- */}
      <div
        style={{
          backgroundColor: '#221F1B',
          padding: isMobile ? '3rem 1rem' : '4rem 1rem',
          textAlign: 'center'
        }}
      >
        <h2
          style={{
            fontFamily: 'DM Sans',
            fontWeight: 700,
            fontSize: '40px', // <-- MODIFIED FONT SIZE
            color: '#FFFFFF',
            marginBottom: isMobile ? '2.5rem' : '4rem'
          }}
        >
          Why is Cypherock the best {coin.name} wallet?
        </h2>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: isMobile ? '24px' : '40px',
            marginBottom: '104px'
          }}
        >
          {whyCypherockCardsData.map((card, j) => (
            <div
              key={j}
              style={{
                borderRadius: 16,
                overflow: 'hidden',
                width: isMobile ? 'calc(100% - 32px)' : 300,
                maxWidth: isMobile ? '340px' : '300px',
                display: 'flex',
                flexDirection: 'column',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            >
              <div
                style={{
                  backgroundColor: '#25211E', // Matching upper part of card background
                  padding: '24px 16px 16px 16px',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minHeight: '150px' // Added to maintain some visual consistency if images vary in height
                }}
              >
                <img
                  src={card.imgSrc} // Use dynamic image source
                  alt={`Cypherock X1 feature illustration - Card ${j + 1}`} // More generic alt text
                  style={{
                    width: '100%',
                    maxWidth: card.imgSrc.includes('coinbureau') // Check for coinbureau in general
                      ? '220px'
                      : '120px', // Adjust size for different images
                    height: 'auto',
                    maxHeight: '100px' // Ensure images don't get too tall
                  }}
                />
              </div>
              <div
                style={{
                  backgroundColor: '#1D1914', // Matching lower part of card background
                  padding: '24px',
                  flexGrow: 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-start' // Changed to flex-start if text length varies
                }}
              >
                <p
                  style={{
                    fontFamily: 'DM Sans',
                    fontWeight: 400,
                    fontSize: isMobile ? '0.9rem' : '1rem',
                    color: '#FFFFFF',
                    textAlign: 'center',
                    lineHeight: '1.6',
                    margin: 0 // Remove default margin from p
                  }}
                >
                  {card.text}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p
          style={{
            fontFamily: 'DM Sans',
            fontWeight: 400,
            fontSize: isMobile ? '1rem' : '1.125rem',
            color: '#FFFFFF',
            lineHeight: '1.6',
            maxWidth: '800px',
            margin: '0 auto',
            marginBottom: '50px'
          }}
        >
          If you want long-term {coin.name} wallet security, Cypherock offers a
          smart, simple solution. You don’t just store your {coin.name}. You
          protect it like a pro!
        </p>
        <a
          href="https://www.cypherock.com/features#features__comparion-section"
          style={{
            display: 'inline-block',
            padding: '12px 32px',
            borderRadius: 8,
            background: 'linear-gradient(90deg, #E0B36A 0%, #CFA15F 100%)',
            color: '#000',
            fontFamily: 'DM Sans',
            fontWeight: 700,
            textDecoration: 'none',
            fontSize: isMobile ? '1rem' : '1.125rem'
          }}
        >
          See the full comparison
        </a>
      </div>
      {/* --- END MODIFIED Why Cypherock SECTION --- */}

      {/* CySync Section */}
      <div
        style={{
          backgroundColor: '#25211E',
          padding: isMobile ? '3rem 1rem' : '4rem 1rem'
        }}
      >
        <section
          style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}
        >
          <h2
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 700,
              fontSize: '40px', // <-- MODIFIED FONT SIZE
              color: '#FFFFFF',
              marginBottom: '1.5rem'
            }}
          >
            Buy, Manage, Swap and Track Your {coin.name} Effortlessly
          </h2>
          <p
            style={{
              fontFamily: 'DM Sans',
              fontWeight: 400,
              fontSize: isMobile ? '1rem' : '1.125rem',
              color: '#8B8682',
              margin: '0 auto 2.5rem auto',
              lineHeight: '1.6',
              maxWidth: '900px'
            }}
          >
            Managing your {coin.name} shouldn’t feel like a full-time job. With
            Cypherock X1 and the CySync app, it’s simple.
            <br />
            <br />
            CySync is the companion app that connects you with Cypherock X1. It
            brings everything you need to one place, without putting your keys
            at risk. You can check your balance, track transactions, and manage
            your entire portfolio without exposing your private keys.
            <br />
            <br />
            Users can also use it as a {coin.name} wallet tracker and stay
            updated on their holdings in real time. CySync also works as a{' '}
            {coin.symbol?.toUpperCase()} portfolio tracker to give a clear
            picture of your assets across all supported wallets. Whether you’re
            buying, holding, or trading {coin.name}, CySync gives you full
            control. All your transactions can be verified offline using the X1
            Vault device. That means your {coin.symbol?.toUpperCase()} stays
            safe, no matter what.
          </p>
          <img
            src="/assets/images/portfolio-management/app.svg"
            alt="CySync App interface"
            style={{
              display: 'block',
              margin: '0 auto 2.5rem auto',
              maxWidth: '100%',
              width: isMobile ? '90%' : '700px'
            }}
          />
          <img
            src="/assets/images/get-started/supported-stripe.svg"
            alt="Supported platforms for CySync"
            style={{
              display: 'block',
              margin: '0 auto 2.5rem auto',
              maxWidth: '100%',
              width: isMobile ? '90%' : '600px'
            }}
          />
          <a
            href="/get-started"
            style={{
              display: 'inline-block',
              padding: '12px 32px',
              borderRadius: 8,
              border: '1px solid #E0B36A',
              color: '#E0B36A',
              fontFamily: 'DM Sans',
              fontWeight: 700,
              textDecoration: 'none',
              fontSize: isMobile ? '1rem' : '1.125rem'
            }}
          >
            Get Started
          </a>
        </section>
      </div>

      {/* Feature Tiles (alternating) */}
      {features.map((f, i) => (
        <div
          key={f.title}
          style={{
            backgroundColor: i % 2 === 0 ? '#1a1919' : '#221F1B',
            padding: isMobile ? '2rem 1rem' : '4rem 1rem'
          }}
        >
          <section
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              display: 'flex',
              flexDirection: isMobile
                ? 'column'
                : i % 2 === 0
                ? 'row'
                : 'row-reverse',
              alignItems: 'center',
              gap: isMobile ? '1.5rem' : '2rem'
            }}
          >
            <img
              src={f.img}
              alt={f.title}
              style={{
                flex: isMobile ? '1 1 100%' : '1 1 300px',
                borderRadius: 8,
                width: isMobile ? '100%' : 'auto',
                maxWidth: isMobile ? '350px' : '100%'
              }}
            />
            <div
              style={{
                flex: isMobile ? '1 1 100%' : '2 1 400px',
                textAlign: isMobile ? 'center' : 'left'
              }}
            >
              <h3
                style={{
                  fontFamily: 'DM Sans',
                  fontWeight: 700,
                  fontSize: isMobile ? '1.25rem' : '1.5rem',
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
                  fontSize: isMobile ? '0.9rem' : '1rem',
                  color: '#FFFFFF',
                  lineHeight: '1.5'
                }}
              >
                {f.text}
              </p>
              {f.title !== 'Seamlessly Connect With dApps' && (
                <a
                  href={f.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    marginTop: '1rem',
                    fontFamily: 'DM Sans',
                    fontWeight: 700,
                    color: '#E0B36A',
                    textDecoration: 'none'
                  }}
                >
                  Learn more…
                </a>
              )}
            </div>
          </section>
        </div>
      ))}

      {/* See Full List */}
      <div
        style={{
          backgroundColor: 'rgb(34, 31, 27)', // This is #221F1B
          padding: isMobile ? '2.5rem 1rem' : '3rem 1rem',
          textAlign: 'center'
        }}
      >
        <a
          href="/features"
          style={{
            display: 'inline-block',
            padding: '12px 32px',
            borderRadius: 8,
            border: '1px solid #E0B36A',
            color: '#E0B36A',
            fontFamily: 'DM Sans',
            fontWeight: 700,
            textDecoration: 'none',
            fontSize: isMobile ? '1rem' : '1.125rem'
          }}
        >
          See full list of features
        </a>
      </div>

      <CoinFaq faqs={faqs} />
    </>
  );
}
