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
      <Grid container className={classes.seoRoot}>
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
        </Grid>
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
      </Grid>
    )
  );
};

export default Coin;
