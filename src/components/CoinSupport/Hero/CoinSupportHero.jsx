// CoinSupportHero.jsx
import { useEffect, useRef, useState } from 'react';
import { AssetDetails } from '../AssetDetails/AssetDetails';
import coinDetail from './coinData.json';
import axios from 'axios';

export const CoinSupportHero = () => {
  const [inputField, setInputField] = useState('');
  const [searchToken, setSearchToken] = useState(coinDetail);
  const loggerTimeoutID = useRef(null);

  const inputHandler = value => {
    setInputField(value);
  };

  useEffect(() => {
    if (!inputField.length) {
      setSearchToken(coinDetail);
      return;
    }

    const query = inputField.toLowerCase();
    const results = [];

    for (let i = 0; i < coinDetail.length; i++) {
      const coin = coinDetail[i];
      const weightage = { symbol: 0, name: 0, chain: 0 };

      if (coin.symbol.toLowerCase().includes(query)) {
        weightage.symbol = (query.length / coin.symbol.length) * 100;
      }
      if (coin.name.toLowerCase().includes(query)) {
        weightage.name = (query.length / coin.name.length) * 100;
      }
      const allChains = Object.keys(coin.platforms);
      const matchingChain = allChains.find(chain =>
        chain.toLowerCase().includes(query)
      );
      if (matchingChain) {
        weightage.chain = (query.length / matchingChain.length) * 100;
      }

      const totalWeightage = Object.values(weightage).reduce(
        (acc, num) => acc + num,
        0
      );

      if (totalWeightage) {
        results.push({
          ...coin,
          weightage: { ...weightage, total: totalWeightage }
        });
      }
    }

    const sortedResults = results.sort(
      (a, b) =>
        (b.weightage.symbol === 100 || b.weightage.name === 100
          ? Number.MAX_SAFE_INTEGER
          : b.weightage.symbol * 3 + b.weightage.name * 2 + b.weightage.chain) -
        (a.weightage.symbol === 100 || a.weightage.name === 100
          ? Number.MAX_SAFE_INTEGER
          : a.weightage.symbol * 3 + a.weightage.name * 2 + a.weightage.chain)
    );

    logOnTelegram(query);
    setSearchToken(sortedResults);
  }, [inputField]);

  const logOnTelegram = async text => {
    try {
      if (loggerTimeoutID.current) {
        clearTimeout(loggerTimeoutID.current);
        loggerTimeoutID.current = null;
      }

      loggerTimeoutID.current = setTimeout(() => {
        const botID = 'YOUR_BOT_ID';
        const chatID = 'YOUR_CHAT_ID';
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

  const SearchIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2" />
      <path
        d="M21 21L16.65 16.65"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );

  return (
    <>
      <section className="coin-support-hero__wrapper">
        <div className="coin-support-hero__container">
          <div className="coin-support-hero__body">
            <div className="coin-support-hero__typography">
              <h1 className="coin-support-hero__subheading">Coins Supported</h1>
              <div className="coin-support-hero__input">
                <input
                  className="coin-support-hero__input-box"
                  placeholder="Search your favourite tokens"
                  value={inputField}
                  onChange={e => inputHandler(e.target.value)}
                />
                <button className="coin-support-hero__input-btn">
                  <SearchIcon />
                </button>
              </div>
            </div>

            <div className="coin-support-hero__icon">
              <img
                src="/assets/images/support-coin/hero-icon.png"
                alt="Coin support illustration"
              />
            </div>
          </div>
        </div>
      </section>

      <AssetDetails
        searchToken={searchToken}
        chainBtnHandler={value => setInputField(value)}
      />
    </>
  );
};
