import React from 'react';
import clsx from 'clsx';

// Material UI Imports
import { Grid, Typography, Button, Avatar, Paper } from '@mui/material';

import millify from 'millify';
import getCoinData from '@utils/getCoinData';

const PREFIX = 'Coin';

const classes = {
  seoRoot: `${PREFIX}-seoRoot`,
  heroWrapper: `${PREFIX}-heroWrapper`,
  heroLeftWrapper: `${PREFIX}-heroLeftWrapper`,
  heroRightWrapper: `${PREFIX}-heroRightWrapper`,
  text: `${PREFIX}-text`,
  heading: `${PREFIX}-heading`,
  heading2: `${PREFIX}-heading2`,
  button: `${PREFIX}-button`,
  anchorReset: `${PREFIX}-anchorReset`,
  secondaryText: `${PREFIX}-secondaryText`,
  contentWrapper1: `${PREFIX}-contentWrapper1`,
  contentWrapper1Content: `${PREFIX}-contentWrapper1Content`,
  contentWrapper2: `${PREFIX}-contentWrapper2`,
  contentWrapper3: `${PREFIX}-contentWrapper3`,
  image: `${PREFIX}-image`,
  bottomBannerButton: `${PREFIX}-bottomBannerButton`,
  dataCapsule: `${PREFIX}-dataCapsule`,
  dataCapsuleHeader: `${PREFIX}-dataCapsuleHeader`,
  dataCapsuleText: `${PREFIX}-dataCapsuleText`,
  dataCapsuleText2: `${PREFIX}-dataCapsuleText22`,
  dataCapsuleImageWrapper: `${PREFIX}-dataCapsuleImageWrapper`,
  statWrapper: `${PREFIX}-statWrapper`,
  poweredWrapper: `${PREFIX}-poweredWrapper`,
  imageLogo: `${PREFIX}-imageLogo`,
  contentTextCoinWrapper: `${PREFIX}-contentTextCoinWrapper`,
  darkText: `${PREFIX}-darkText`,
  contentText: `${PREFIX}-contentText`,
  contentHeading: `${PREFIX}-contentHeading`,
  contentButton: `${PREFIX}-contentButton`,
  heroImage: `${PREFIX}-heroImage`
};

const Coin = ({ slug }) => {
  const [coinData, setCoinData] = React.useState({});
  const [isLoading, setLoading] = React.useState(true);

  React.useEffect(() => {
    console.log(slug);

    getCoinData(slug).then(res => {
      setCoinData({
        ...res
      });
      setLoading(false);
    });
  }, []);

  React.useEffect(() => {
    if (document && !isLoading) {
      const element = document.getElementById('description_text');
      element.innerHTML = coinData.description.en;
    }
  }, [coinData, isLoading]);

  return (
    !isLoading && (
      <div>
        <div className="coin-hero__wrapper">
          <section className="coin-hero__section">
            <div>
              <div className="coin-hero__header">
                <img
                  alt={coinData.name}
                  src={coinData.image.large}
                  className="coin-hero__logo--mobile"
                />
                <h2 className="coin-hero__title">
                  Best crypto wallet for {coinData.name}
                </h2>
              </div>
              <div className="coin-hero__body">
                <p className="coin-hero__body-title">
                  Looking for the best hardware wallet to store ARB?
                </p>
                <p className="coin-hero__body-desc">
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
              <a className="cy-btn cy-btn-primary">
                <span>Get your Cypherock X1</span>
              </a>
            </div>
            <img
              alt={coinData.name}
              src={coinData.image.large}
              className="coin-hero__logo--desktop"
            />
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
                  Tezos is a coin created by a former Morgan Stanley analyst,
                  Arthur Breitman. It is a smart contract platform which is does
                  not involve in mining Tezos coins. It is a coin that promotes
                  themselves on major ideas of self-amendment and on-chain
                  governance. It is an Ethereum-like blockchain that hosts smart
                  contracts
                </p>
                <a>More...</a>
              </div>
            </div>
          </section>
        </div>
        <div className="coin-cysync__wrapper">
          <section className="coin-cysync__section">
            <h2 className="coin-cysync__title">
              Manage your arbitrum using cySync Desktop
            </h2>
            <p className="coin-cysync__subtitle">
              CySync App comes with your Cypherock X1 to help you seamlessly
              manage your crypto
            </p>
            <img
              className="coin-cysync__cysync-app-img"
              alt="CySync App"
              src="/assets/images/coin/cysync-app.png"
            />
            <img
              className="coin-cysync__supported-platforms-img coin-cysync__supported-platforms-img--desktop"
              alt="Supported on MacOS, Windows and Linux"
              src="/assets/images/coin/supports-desktop.svg"
            />
            <img
              className="coin-cysync__supported-platforms-img coin-cysync__supported-platforms-img--tab"
              alt="Supported on MacOS, Windows and Linux"
              src="/assets/images/coin/supports-tab.svg"
            />
            <img
              className="coin-cysync__supported-platforms-img coin-cysync__supported-platforms-img--mobile"
              alt="Supported on MacOS, Windows and Linux"
              src="/assets/images/coin/supports-mobile.svg"
            />
            <a className="cy-btn cy-btn-secondary">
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
        <div>
          <div className="coin-features__wrapper">
            <section className="coin-features__section">
              <img className="coin-features__thumbnail" />
              <div className="coin-features__content-container">
                <h3 className="coin-features__title">
                  World's first hardware wallet without seed phrase backup
                </h3>
                <p className="coin-features__desc">
                  Cypherock X1 eliminates seed phrase risks, waving goodbye to
                  vulnerabilities and potential failures. No more metal backups
                  or paper backups needed - we've redesigned security for your
                  peace of mind.
                </p>
              </div>
            </section>
          </div>
        </div>

        {/*  
          <Grid container className={classes.heroWrapper}>
          <Grid item sm={6} className={classes.heroLeftWrapper}>
            <Grid container></Grid>
            <Typography
              variant="h3"
              component="h1"
              className={clsx(classes.text, classes.heading)}
            >
              Truly Own Your {coinData.symbol.toUpperCase()} Assets Safely
            </Typography>
            <Typography variant="h4" className={classes.text}>
              Secure your {coinData.name} assets without a single point of
              failure.
            </Typography>
            <Typography
              variant="body2"
              className={clsx(classes.secondaryText, classes.text)}
            >
              Secure your {coinData.name} assets without a single point of
              failure in backing up the seed phrase! Secure{' '}
              {coinData.symbol.toUpperCase()} with Cypherock X1 and experience
              best in class security while using a hardware wallet. Cold storage
              wallets provide security from threats that arise from being
              connected to the internet. Cypherock X1 provides additional
              security by adding distributed storage to the mix.
            </Typography>
            <Button
              className={classes.button}
              variant={'contained'}
              href="https://www.cypherock.com/product/cypherock-x1"
              target="_blank"
            >
              Buy X1 Vault
            </Button>
          </Grid>
          <Grid item sm={6} className={classes.heroRightWrapper}>
            <img
              alt={coinData.name}
              src={coinData.image.large}
              className={classes.heroImage}
            />
            <img
              src="/assets/old/seo/hero.svg"
              className={clsx(classes.image, classes.imageShrink)}
            />
          </Grid>
        </Grid> */}
        <Grid container className={classes.contentWrapper1}>
          <Grid item sm={1} />
          <Grid item sm={10}>
            <Grid container>
              <Grid item sm={6}>
                <Typography
                  className={clsx(classes.darkText, classes.heading2)}
                >
                  Manage your {slug} using cySync Desktop
                </Typography>
              </Grid>
              <Grid item sm={6} className={classes.contentWrapper1Content}>
                <a
                  className={clsx(classes.anchorReset, classes.button)}
                  href="/get-started"
                >
                  Download Desktop App
                </a>
              </Grid>
            </Grid>
            <Grid
              container
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: 20
              }}
            >
              <img
                src="/assets/old/seo/app_device_1.svg"
                alt="desktop_image_app"
                className={classes.image}
              />
            </Grid>
          </Grid>
          <Grid item sm={1} />
        </Grid>
        <Grid container className={classes.contentWrapper3}>
          <Grid item sm={6}>
            <Typography variant="h4" className={classes.text}>
              What is{' '}
              {coinData.name + ' ' + `(${coinData.symbol.toUpperCase()})`}
            </Typography>
            <Typography
              variant="body1"
              className={classes.text}
              id="description_text"
            >
              {coinData.description.en}
            </Typography>
          </Grid>
          <Grid
            item
            sm={6}
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center'
            }}
          >
            <Paper className={classes.dataCapsule}>
              <Grid
                sx={{ p: '10px' }}
                container
                className={classes.dataCapsuleHeader}
              >
                <Grid item xs={4} className={classes.dataCapsuleImageWrapper}>
                  <Avatar
                    alt={coinData.name}
                    src={coinData.image.small}
                    className={classes.imageLogo}
                  />
                </Grid>
                <Grid item xs={8}>
                  <Typography
                    variant="body1"
                    gutterBottom
                    className={clsx(classes.dataCapsuleText)}
                  >
                    {coinData.name + ' ' + `(${coinData.symbol.toUpperCase()})`}
                  </Typography>
                  <Grid
                    container
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end'
                    }}
                  >
                    <Typography
                      variant="body1"
                      className={clsx(classes.dataCapsuleText)}
                    >
                      {coinData.market_data.current_price.usd.toPrecision(7)} $
                    </Typography>
                    <span style={{ width: 10 }} />
                    <Typography
                      variant="body2"
                      className={classes.text}
                      style={{ marginBottom: 2 }}
                    >
                      {' '}
                      {`USD (${coinData.market_data.price_change_24h_in_currency.usd.toPrecision(
                        5
                      )} $)`}
                    </Typography>
                  </Grid>
                </Grid>
              </Grid>
              <Grid container>
                <Grid item xs={4} className={classes.statWrapper}>
                  <Typography className={classes.dataCapsuleText2}>
                    RANK
                  </Typography>
                  <Typography className={classes.dataCapsuleText2}>
                    {coinData.market_cap_rank}
                  </Typography>
                </Grid>
                <Grid item xs={4} className={classes.statWrapper}>
                  <Typography className={classes.dataCapsuleText2}>
                    MARKET CAP
                  </Typography>
                  <Typography className={classes.dataCapsuleText2}>
                    $ {millify(coinData.market_data.market_cap.usd)}
                  </Typography>
                </Grid>
                <Grid item xs={4} className={classes.statWrapper}>
                  <Typography className={classes.dataCapsuleText2}>
                    VOLUME
                  </Typography>
                  <Typography className={classes.dataCapsuleText2}>
                    {millify(coinData.market_data.circulating_supply)}
                  </Typography>
                </Grid>
              </Grid>
              <Grid container className={classes.poweredWrapper}>
                <a href="https://www.coingecko.com/" target="_blank">
                  <Typography className={classes.dataCapsuleText2}>
                    Powered by{' '}
                    <strong style={{ marginLeft: '0.3rem' }}>CoinGecko</strong>
                  </Typography>
                </a>
              </Grid>
            </Paper>
          </Grid>
        </Grid>
        <Grid container className={classes.contentWrapper2}>
          <a
            href="https://www.cypherock.com/product/cypherock-x1"
            target="_blank"
            className={classes.anchorReset}
          >
            <Button
              className={clsx(classes.button, classes.bottomBannerButton)}
            >
              Buy X1 Vault
            </Button>
          </a>
          <img
            src="/assets/old/seo/app_device_3.svg"
            alt="desktop_image_app"
            className={classes.image}
          />
        </Grid>
      </div>
    )
  );
};

export default Coin;
