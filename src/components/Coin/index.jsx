import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';

import millify from 'millify';
import getCoinData from '@utils/getCoinData';

const features = [
  {
    title: "World's first hardware wallet without seed phrase backup",
    desc: "Cypherock X1 eliminates seed phrase risks, waving goodbye to vulnerabilities and potential failures. No more metal backups or paper backups needed - we've redesigned security for your peace of mind.",
    img: '/assets/images/coin/no-seed-phrase.svg'
  },
  {
    title: "Cypherock X1 doesn't centralize your keys like other wallets",
    desc: "Cypherock X1 hardware wallet decentralizes your private keys to give you 10x more security. Your private keys are split into 5 parts cryptographically and are housed in 5 tamper resistant hardware components - 4 X1 cards and 1 X1 vault. Losing 1 or 2 components doesn't mean losing funds!",
    img: '/assets/images/coin/centralize.svg'
  },
  {
    title: 'Use Cypherock X1 as a seed phrase backup',
    desc: "You can import seed phrases of up-to 4 wallets like Metamask, Ledger, Trezor, Trust Wallet into Cypherock X1 and use Cypherock X1 as a seed phrase backup. Sounds cool isn't it?",
    img: '/assets/images/coin/seed-phrase-backup.svg'
  },
  {
    title: 'Effortless Crypto Portfolio Management',
    desc: "Simplify your crypto journey with our user-friendly app 'cySync'. Cypherock X1 is designed for both beginners and experts, ensuring seamless crypto portfolio management across multiple wallets without compromising on security.",
    img: '/assets/images/coin/portfolio-management.svg'
  },
  {
    title: 'Bank-Grade Security Features',
    desc: 'Elevate your digital asset protection with tamper-proof NFC enabled smartcards, EAL6+ certification, dual-chip architecture, OLED display, and a joystick for offline verification. Cypherock X1 offers bank-grade security in the convenience of a hardware wallet.',
    img: '/assets/images/coin/security.svg'
  },
  {
    title: 'Seamlessly Connect With dApps',
    desc: 'Connect with your favorite DeFi dApps effortlessly. Cypherock X1 integrates flawlessly with WalletConnect, ensuring a smooth and secure crypto experience every time.',
    img: '/assets/images/coin/dApps.svg'
  }
];

const Coin = ({ slug }) => {
  const [coinData, setCoinData] = React.useState({});
  const [isLoading, setLoading] = React.useState(true);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [description, setDescription] = useState('');

  const canonicalUrl = `https://www.cypherock.com/coin/${slug}`;

  React.useEffect(() => {
    getCoinData(slug).then(res => {
      setCoinData({
        ...res
      });
      const div = document.createElement('div');
      div.innerHTML = res.description?.en || '';
      setDescription(div.textContent);
      setLoading(false);
    });
  }, []);

  return (
    !isLoading && (
      <>
        {/*<Helmet>
          <title>{`Best Crypto Wallet for ${coinData.name} | Cypherock`}</title>
          <link rel="canonical" href={canonicalUrl} />
        </Helmet> */}
        <div className="coin-hero__wrapper">
          <section className="coin-hero__section">
            <div className="coin-hero__body-container">
              <div className="coin-hero__header">
                <div className="coin-hero__logo-container--mobile">
                  <img alt={coinData.name} src={coinData.image.large} />
                </div>
                <h2 className="coin-hero__title">
                  Best crypto wallet for {coinData.name}
                </h2>
              </div>
              <div className="coin-hero__content-container">
                <p className="coin-hero__title">
                  Looking for the best hardware wallet to store{' '}
                  {coinData.symbol.toUpperCase()}?
                </p>
                <p className="coin-hero__desc">
                  Cypherock X1 is the answer - Say goodbye to seed phrase
                  vulnerabilities and embrace a cold storage solution that
                  eliminates single points of failure. Cypherock X1 enhances
                  private key security by decentralizing cryptographic parts
                  across multiple tamper resistant components - 4 X1 cards and 1
                  vault device. You just need to fetch any one of the four X1
                  cards and tap it on the vault device to make the transaction.
                  Losing one or two components doesn't mean losing funds.
                  Cypherock X1 cold wallet currently supports 3000+ tokens and
                  coins on multiple networks.
                </p>
              </div>
              <a
                className="cy-btn cy-btn-primary"
                href="https://www.cypherock.com/product/cypherock-x1"
              >
                <span>Get your Cypherock X1</span>
              </a>
            </div>
            <div className="coin-hero__logo-container--desktop">
              <img alt={coinData.name} src={coinData.image.large} />
            </div>
          </section>
        </div>
        <div className="coin-about__wrapper">
          <section className="coin-about__section">
            <h3 className="coin-about__title">
              What is {coinData.name} ({coinData.symbol.toUpperCase()})
            </h3>
            <div className="coin-about__content-container">
              <div className="coin-about__gecko-card-container">
                <div className="coin-about__gecko-card-header">
                  <img
                    alt={coinData.name}
                    src={coinData.image.large}
                    className="coin-about__gecko-card-coin-logo--tab"
                  />
                  <div className="coin-about__gecko-card-header-content-container">
                    <div>
                      <img
                        alt={coinData.name}
                        src={coinData.image.large}
                        className="coin-about__gecko-card-coin-logo--mobile"
                      />
                      <span className="coin-about__gecko-card-header-coin-title">
                        {coinData.name} ({coinData.symbol.toUpperCase()})
                      </span>
                    </div>
                    <span className="coin-about__gecko-card-header-coin-details">
                      {coinData.market_data.current_price.usd.toPrecision(7)} ${' '}
                      {`USD (${coinData.market_data.price_change_24h_in_currency.usd.toPrecision(
                        5
                      )} $)`}
                    </span>
                  </div>
                </div>
                <div className="coin-about__gecko-card-body">
                  <div className="coin-about__gecko-card-body-row">
                    <span className="coin-about__gecko-card-body-row-title">
                      Rank
                    </span>
                    <span className="coin-about__gecko-card-body-row-content">
                      {coinData.market_cap_rank}
                    </span>
                  </div>
                  <div className="coin-about__gecko-card-body-row">
                    <span className="coin-about__gecko-card-body-row-title">
                      Market Cap
                    </span>
                    <span className="coin-about__gecko-card-body-row-content">
                      $ {millify(coinData.market_data.market_cap.usd)}
                    </span>
                  </div>
                  <div className="coin-about__gecko-card-body-row">
                    <span className="coin-about__gecko-card-body-row-title">
                      Volume
                    </span>
                    <span className="coin-about__gecko-card-body-row-content">
                      {millify(coinData.market_data.circulating_supply)}
                    </span>
                  </div>
                </div>
                <div className="coin-about__gecko-card-footer">
                  <p>
                    Powered by{' '}
                    <a href="https://www.coingecko.com/" target="_blank">
                      CoinGecko
                    </a>
                  </p>
                </div>
              </div>
              <div className="coin-about__desc-container">
                <p>
                  {isDescriptionExpanded
                    ? description
                    : description.slice(0, 500)}
                </p>
                {!isDescriptionExpanded && description.length > 500 ? (
                  <button
                    onClick={() => {
                      setIsDescriptionExpanded(true);
                    }}
                  >
                    More...
                  </button>
                ) : (
                  false
                )}
              </div>
            </div>
          </section>
        </div>
        <div className="coin-cysync__wrapper">
          <section className="coin-cysync__section">
            <h2 className="coin-cysync__title">
              Manage your {coinData.name.toLowerCase()} using cySync Desktop
            </h2>
            <p className="coin-cysync__subtitle">
              CySync App comes with your Cypherock X1 to help you seamlessly
              manage your crypto
            </p>
            <img
              className="coin-cysync__cysync-app-img"
              alt="CySync App is supported on MacOS, Windows and Linux"
              src="/assets/images/coin/cysync-app-img.png"
            />
            <img
              className="coin-cysync__supports-img coin-cysync__supports-img--desktop"
              alt="We support all major platforms"
              src="/assets/images/coin/supports--desktop.svg"
            />
            <img
              className="coin-cysync__supports-img coin-cysync__supports-img--tab"
              alt="We support all major platforms"
              src="/assets/images/coin/supports--tab.svg"
            />
            <img
              className="coin-cysync__supports-img coin-cysync__supports-img--mobile"
              alt="We support all major platforms"
              src="/assets/images/coin/supports--mobile.svg"
            />
            <a className="cy-btn cy-btn-secondary" href="/get-started">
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
            <p className="coin-why-is-x1-best__heading">
              Why is Cypherock X1 The Best Ledger Alternative?
            </p>
            <p className="coin-why-is-x1-best__subheading">
              Cypherock X1 Is The Safest Hardware Wallet, Period.
            </p>
            <p className="coin-why-is-x1-best__detail">
              Cypherock X1 reigns supreme as the best cold wallet rated by{' '}
              <a href="" target="_blank">
                Coin Bureau
              </a>
              , blending open-source reliability with top-tier security. Audited
              by{' '}
              <a href="" target="_blank">
                Keylabs
              </a>
              , the hardware security firm that has found vulnerabilities in
              Ledger and Trezor, this hardware wallet is the best Ledger or
              Trezor alternative.
            </p>
          </section>
        </div>
        {features.map(({ title, desc, img }) => (
          <div className="coin-features__wrapper" key={title}>
            <section className="coin-features__section">
              <img
                className="coin-features__feature-img"
                src={img}
                alt={title}
              />
              <div className="coin-features__content-container">
                <h3 className="coin-features__title">{title}</h3>
                <p className="coin-features__desc">{desc}</p>
              </div>
            </section>
          </div>
        ))}
      </>
    )
  );
};

export default Coin;
