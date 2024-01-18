import { useEffect, useRef, useState } from 'react';
import { AssetDetails } from '../AssetDetails/AssetDetails';
import coinDetail from './coinData.json';
import axios from 'axios';

export const CoinSupportHero = () => {
  const [inputFeild, setInputFeild] = useState('');
  const [searchToken, setSearchToken] = useState(coinDetail);
  const loggerTimeoutID = useRef(null);

  const chainBtnHandler = value => {
    setInputFeild(value);
  };
  const inputHandler = value => {
    setInputFeild(value);
  };

  useEffect(() => {
    const data = coinDetail.filter(
      coin =>
        coin.symbol.toLowerCase().includes(inputFeild.toLowerCase()) ||
        coin.name.toLowerCase().includes(inputFeild.toLowerCase()) ||
        Object.keys(coin.platforms).find(platform =>
          platform.toLowerCase().includes(inputFeild.toLowerCase())
        )
    );
    logOnTelegram(inputFeild.toLowerCase());
    setSearchToken(data);
  }, [inputFeild]);

  const logOnTelegram = async text => {
    try {
      if (loggerTimeoutID.current) {
        clearTimeout(loggerTimeoutID.current);
        loggerTimeoutID.current = null;
      }
      loggerTimeoutID.current = setTimeout(() => {
        const botID = '6874882723:AAEXGWZn5ZDgB3PGcL97RzQnKNP9fmjRZT8';
        const chatID = '-1002115787488';
        if (text.trim().length) {
          axios.get(`https://api.telegram.org/bot${botID}/sendMessage`, {
            params: {
              text,
              chat_id: chatID
            }
          });
        }
      }, 1000);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <section className="coin-support-hero__wrapper">
        <div className="coin-support-hero__container">
          <div className="coin-support-hero__body">
            <div className="coin-support-hero__typography">
              <h1 className="coin-support-hero__subheading">Coin Supported</h1>
              <div className="coin-support-hero__input-container">
                <input
                  className="coin-support-hero__input-box"
                  placeholder="Search your favourite tokens"
                  value={inputFeild}
                  onChange={e => inputHandler(e.target.value)}
                />
                <button className="coin-support-hero__input-btn">
                  <img src="/assets/icons/arrow-right-2.svg" />
                </button>
              </div>
            </div>
            <div className="coin-support-hero__icon">
              <img src="/assets/images/support-coin/hero-icon.png" alt="" />
            </div>
            <div className="coin-support-hero__input-container-mobile">
              <input
                className="coin-support-hero__input-box"
                placeholder="Search your favourite tokens"
                value={inputFeild}
                onChange={e => inputHandler(e.target.value)}
              />
              <button className="coin-support-hero__input-btn">
                <img src="/assets/icons/arrow-right-2.svg" />
              </button>
            </div>
          </div>
        </div>
      </section>
      <AssetDetails
        searchToken={searchToken}
        chainBtnHandler={chainBtnHandler}
      />
    </>
  );
};
