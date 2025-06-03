import React, { useState, useMemo } from 'react';
import striptags from 'striptags';
import { Helmet } from 'react-helmet';
import { millify } from 'millify';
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

export default function Coin({ coin }) {
  const [expand, setExpand] = useState(false);

  const description = useMemo(
    () => formatParagraph(coin.description?.en || '', 4),
    [coin.description]
  );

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

  // FEATURES array must be inside the component to reference `coin.name`
  const features = [
    {
      title: `Bank Grade Security for Your ${coin.name} Wallet Seed Without Any Physical Backup`,
      img: '/assets/images/coin/no-seed-phrase.webp',
      link: 'https://www.cypherock.com/features/no-backup',
      text: `Cypherock X1 eliminates seed phrase risks, waving goodbye to vulnerabilities and potential failures. No more metal backups or paper backups needed to secure your ${coin.name}—we’ve redesigned security for your peace of mind.`
    },
    {
      title: `Cypherock Provides Decentralised Security for Your ${coin.name} Wallet Private Key`,
      img: '/assets/images/coin/centralize.webp',
      link: 'https://www.cypherock.com/features/decentralised-security',
      text: `Cypherock X1 hardware wallet decentralizes your ${coin.name} wallet private keys to give you 10× more security. Your private keys are split into five parts cryptographically and housed in five tamper-resistant hardware components—four X1 Cards and one X1 Vault. Losing one or two components doesn’t mean losing funds!`
    },
    {
      title: `Use Cypherock X1 as a Seed Phrase Backup for Other Wallets`,
      img: '/assets/images/coin/portfolio-management.webp',
      link: 'https://www.cypherock.com/wallet-backup',
      text: `You can import seed phrases from up to four wallets like MetaMask, Ledger, Trezor, and Trust Wallet into Cypherock X1. Use it as a secure seed phrase backup for your ${coin.name}. Sounds cool, right?`
    },
    {
      title: `Effortless ${coin.name} Portfolio Management with CySync Companion App`,
      img: '/assets/images/coin/security.webp',
      link: 'https://www.cypherock.com/portfolio-management',
      text: `Simplify your ${coin.name} journey with our user-friendly app CySync. Cypherock X1 is designed for both beginners and experts. Manage your ${coin.name} and other cryptocurrencies securely, all in one place, without ever exposing your private keys.`
    },
    {
      title: `Plan your ${coin.name} Inheritance, PIN, and Estate Recovery`,
      img: '/assets/images/coin/security.webp',
      link: 'https://www.cypherock.com/cypherock-cover',
      text: `With Cypherock, you can plan your ${coin.name} inheritance and estate recovery to keep your assets safe and accessible to your heirs. Set up a secure PIN and a recovery plan that doesn’t rely on fragile paper or metal backups. Even if some hardware components get lost or damaged, your beneficiaries can still access your ${coin.name} smoothly and safely. This gives you peace of mind knowing your ${coin.name} legacy is protected.`
    },
    {
      title: 'Seamlessly Connect With dApps',
      img: '/assets/images/coin/security.webp',
      link: 'https://www.cypherock.com/features#walletconnect',
      text: `Connect with your favorite DeFi dApps effortlessly. Cypherock X1 integrates flawlessly with WalletConnect, ensuring a smooth and secure ${coin.name} wallet experience every time.`
    }
  ];

  return (
    <>
      <Helmet>
        <title>{`Best Wallet for ${coin.name} | Cypherock X1`}</title>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
        />
      </Helmet>

      {/* ======= Hero Section ======= */}
      <div className="coin-hero__wrapper">
        <section className="coin-hero__section">
          <div className="coin-hero__body-container">
            <div className="coin-hero__header">
              {coin.image?.large && (
                <img
                  className="coin-hero__logo-container--mobile"
                  src={coin.image.large}
                  alt={`${coin.name} logo`}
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
                  `Cypherock X1 is the answer – Say goodbye to seed phrase vulnerabilities and embrace a cold storage solution that eliminates single points of failure. Cypherock X1 enhances private key security by decentralizing it across multiple tamper-resistant components – 4 X1 cards and 1 vault device. Your ${coin.name} stays secure. To authorize a transaction, simply tap any one of the four X1 Cards on the X1 Vault device. This design ensures that even if one or two components are lost, your funds remain secure and accessible. Cypherock X1 supports over 9,000 digital assets across multiple networks. By decentralizing private keys and eliminating the need for seed phrase backups, Cypherock X1 offers a robust and user-friendly solution for long-term crypto storage.`,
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
              <span>Get your Cypherock X1</span>
            </a>
          </div>

          {coin.image?.large && (
            <img
              className="coin-hero__logo-container--desktop"
              src={coin.image.large}
              alt={`${coin.name} logo`}
            />
          )}
        </section>
      </div>

      {/* ======= “What is {token}?” Section ======= */}
      <div className="coin-about__wrapper">
        <section className="coin-about__section">
          <h2 className="coin-about__title">
            What is {coin.name} ({coin.symbol.toUpperCase()})
          </h2>

          <div className="coin-about__content-container">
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
                    alt={`${coin.name} logo`}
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
                  gridTemplateColumns: 'repeat(3, 1fr)',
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

      {/* ======= “How to choose the best {token_name} wallet” Section ======= */}
      <div
        className="coin-hero__wrapper"
        style={{
          backgroundColor: '#131313',
          padding: '3rem 1rem'
        }}
      >
        <section
          className="coin-hero__section"
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            display: 'block'
          }}
        >
          <h2
            style={{
              color: '#FFFFFF',
              fontSize: '2rem',
              marginBottom: '1.5rem',
              lineHeight: '1.3'
            }}
          >
            How to choose the <strong>best {coin.name} wallet</strong>?
          </h2>
          <p
            style={{
              color: '#CCCCCC',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '2rem'
            }}
          >
            Choosing the <strong>best {coin.name} wallet</strong> comes down to
            how much control and security you want. Some wallets are easy to use
            but leave your crypto exposed. Others give you full control but
            require more effort. Let’s break down the types of {coin.name}{' '}
            wallets so you can find the one that fits your needs:
          </p>
          <h3
            style={{
              color: '#FFFFFF',
              fontSize: '1.5rem',
              marginBottom: '1rem'
            }}
          >
            Types of {coin.name} Wallet
          </h3>
          <div style={{ marginBottom: '1.5rem' }}>
            <h4
              style={{
                color: '#FFFFFF',
                fontSize: '1.25rem',
                marginTop: '1.5rem',
                marginBottom: '0.5rem'
              }}
            >
              Centralized Exchange Solutions
            </h4>
            <p
              style={{
                color: '#CCCCCC',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}
            >
              These are wallets you get by default when using platforms like{' '}
              <a
                href="https://www.binance.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#E0B36A', textDecoration: 'none' }}
              >
                Binance
              </a>{' '}
              or{' '}
              <a
                href="https://www.coinbase.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#E0B36A', textDecoration: 'none' }}
              >
                Coinbase
              </a>
              . They’re simple and beginner-friendly. But here’s the catch: the
              exchange holds your private keys. That means if the platform is
              hacked or goes bankrupt, you could lose everything. You’re not
              really in control; you’re trusting a third party.
            </p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h4
              style={{
                color: '#FFFFFF',
                fontSize: '1.25rem',
                marginTop: '1.5rem',
                marginBottom: '0.5rem'
              }}
            >
              Software Wallet
            </h4>
            <p
              style={{
                color: '#CCCCCC',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}
            >
              A software wallet is an app on your phone or computer. You control
              your keys, which gives you more ownership of your {coin.name}.
              These wallets are fast and convenient. But they’re also connected
              to the internet, which makes them vulnerable to hacking, viruses,
              or phishing attacks.
            </p>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <h4
              style={{
                color: '#FFFFFF',
                fontSize: '1.25rem',
                marginTop: '1.5rem',
                marginBottom: '0.5rem'
              }}
            >
              Paper Storage
            </h4>
            <p
              style={{
                color: '#CCCCCC',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}
            >
              With a paper wallet, you print your private key and seed phrases
              on paper and keep it offline. It’s a low-cost, cold storage
              method. But paper can be damaged by water, fire, or even sunlight.
              If you lose or destroy it, your {coin.name} is gone forever.
            </p>
          </div>
          <div style={{ marginBottom: '0' }}>
            <h4
              style={{
                color: '#FFFFFF',
                fontSize: '1.25rem',
                marginTop: '1.5rem',
                marginBottom: '0.5rem'
              }}
            >
              Hardware Wallet
            </h4>
            <p
              style={{
                color: '#CCCCCC',
                fontSize: '1rem',
                lineHeight: '1.6'
              }}
            >
              A hardware wallet is a physical device made just to store your
              crypto keys. It’s offline, so hackers can’t reach it. You sign
              transactions with the device, making it the safest choice for
              long-term holders. For example, the Cypherock X1 hardware wallet
              provides bank-grade security for your {coin.name} wallet and seed
              phrase backup without any physical backup thanks to its
              decentralized architecture.
            </p>
          </div>
        </section>
      </div>

      {/* ======= “Why Cypherock the best {token_name} wallet” (background: #1D1A18, padding: 32px) ======= */}
      <div
        className="coin-about__wrapper"
        style={{
          backgroundColor: '#1D1A18',
          padding: '32px'
        }}
      >
        <section
          className="coin-about__section"
          style={{
            maxWidth: '800px',
            margin: '0 auto',
            display: 'block'
          }}
        >
          <h2
            style={{
              color: '#FFFFFF',
              fontSize: '2rem',
              marginBottom: '1.5rem',
              lineHeight: '1.3'
            }}
          >
            Why is Cypherock the <strong>best {coin.name} wallet</strong>?
          </h2>
          <p
            style={{
              color: '#CCCCCC',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '1rem'
            }}
          >
            Cypherock X1 is the highest rated {coin.name} hardware wallet by{' '}
            <a
              href="https://www.coinbureau.com/review/cypherock-review/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#E0B36A', textDecoration: 'none' }}
            >
              Coin Bureau
            </a>
            , reimagining security with its revolutionary decentralized
            architecture that eliminates the fundamental vulnerabilities in
            traditional hardware wallets.
          </p>
          <p
            style={{
              color: '#CCCCCC',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '1rem'
            }}
          >
            Using advanced Shamir’s Secret Sharing cryptography, it splits your
            private keys across five secure hardware components – X1 Vault and
            four X1 Cards with bank-grade EAL6+ secure elements – ensuring no
            single point of failure exists.
          </p>
          <p
            style={{
              color: '#CCCCCC',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '1rem'
            }}
          >
            This distributed security model provides 360° protection for your{' '}
            {coin.symbol.toUpperCase()} against theft, loss, and physical
            attacks while completely eliminating the need for vulnerable seed
            phrase backups (you can always view seed phrases on the X1 Vault
            device by tapping any X1 Card and entering your PIN). Even if you
            lose up to three components, your crypto remains fully accessible.
          </p>
          <p
            style={{
              color: '#CCCCCC',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '1.5rem'
            }}
          >
            If you want long-term {coin.name} wallet security, Cypherock offers
            a smart, simple solution. You don’t just store your {coin.name}. You
            protect it like a pro.!
          </p>
          <a
            href="https://www.cypherock.com/features#features__comparion-section"
            className="cy-btn cy-btn-secondary"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              backgroundColor: 'transparent',
              borderColor: '#E0B36A',
              color: '#E0B36A'
            }}
          >
            <span>See the Full Comparison</span>
          </a>
        </section>
      </div>

      {/* ======= Manage with CySync Section (restyled paragraph) ======= */}
      <div className="coin-cysync__wrapper">
        <section className="coin-cysync__section">
          <h2 className="coin-cysync__title" style={{ color: '#FFFFFF' }}>
            Buy, Manage, Swap and Track Your {coin.name} Effortlessly
          </h2>
          <p
            className="coin-cysync__subtitle"
            style={{
              color: '#CCCCCC',
              fontSize: '1rem',
              lineHeight: '1.6',
              marginBottom: '1.5rem'
            }}
          >
            Managing your {coin.name} shouldn’t feel like a full-time job. With{' '}
            <a
              href="https://www.cypherock.com/cysync"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: '#e0b36a', textDecoration: 'underline' }}
            >
              CySync
            </a>{' '}
            and Cypherock X1, it’s simple. CySync is the companion app that
            connects you with Cypherock X1. It brings everything you need to one
            place, without putting your keys at risk. You can check your
            balance, track transactions, and manage your entire portfolio
            without exposing your private keys. Users can also use it as a{' '}
            <strong>{coin.name} wallet tracker</strong> and stay updated on
            their holdings in real time. CySync also works as a{' '}
            <strong>{coin.name} portfolio tracker</strong> to give a clear
            picture of your assets across all supported wallets. Whether you’re
            buying, holding, or trading {coin.name}, CySync gives you full
            control. All your transactions can be verified offline using the X1
            Vault device. That means your {coin.name} stays safe, no matter
            what.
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

      {/* ======= Why Cypherock X1 is The Best {token_name} Wallet? Section ======= */}
      <div className="coin-why-is-x1-best__wrapper">
        <section className="coin-why-is-x1-best__section">
          <img
            className="coin-why-is-x1-best__coinbureau-badge"
            alt="Rated 4.8/5 by Coin Bureau"
            src="/assets/images/coin/coinbureau-badge.webp"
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

      {/* ======= Feature Sections ======= */}
      {features.map(f => {
        const isDappsCard = f.title === 'Seamlessly Connect With dApps';

        return (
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

                {isDappsCard ? (
                  <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                    <a
                      className="cy-btn cy-btn-secondary"
                      href="/features"
                      style={{
                        backgroundColor: 'transparent',
                        borderColor: '#E0B36A',
                        color: '#E0B36A',
                        marginTop: '1.5rem'
                      }}
                    >
                      <span>See full list of features</span>
                    </a>
                  </div>
                ) : (
                  <div style={{ marginTop: 'auto', textAlign: 'right' }}>
                    <a
                      href={f.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: '#ccc',
                        textDecoration: 'none'
                      }}
                    >
                      Learn more…
                    </a>
                  </div>
                )}
              </div>
            </section>
          </div>
        );
      })}

      {/* ======= FAQ Section ======= */}
      <CoinFaq faqs={faqs} />
    </>
  );
}
