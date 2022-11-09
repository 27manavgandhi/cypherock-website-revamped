import { useState } from "react";
import { AssetDetails } from "../AssetDetails/AssetDetails";
import coinDetail from "./coinData.json";

export const CoinSupportHero = () => {
  // const coinDetail = [
  //   {
  //     coinIcon: "/assets/icons/bitcoin.png",
  //     coinName: "BTC",
  //     coinFullName: "Bitcoin",
  //     CoinChain: "Bitcoin",
  //     CoinChainDesktop: "Bitcoin",
  //   },
  //   {
  //     coinIcon: "/assets/icons/eth.png",
  //     coinName: "ETH",
  //     coinFullName: "Ethereum",
  //     CoinChain: "Ethereum",
  //     CoinChainDesktop: "Ethereum Chain",
  //   },
  //   {
  //     coinIcon: "/assets/icons/dashcoin.png",
  //     coinName: "DASH",
  //     coinFullName: "Dash",
  //     CoinChain: "Dash",
  //     CoinChainDesktop: "Dash",
  //   },
  //   {
  //     coinIcon: "/assets/icons/litecoin.png",
  //     coinName: "LTC",
  //     coinFullName: "Litecoin",
  //     CoinChain: "Litecoin",
  //     CoinChainDesktop: "Litecoin",
  //   },
  //   {
  //     coinIcon: "/assets/icons/dogecoin.png",
  //     coinName: "DOGE",
  //     coinFullName: "Dogecoin",
  //     CoinChain: "Doge",
  //     CoinChainDesktop: "Doge",
  //   },
  //   {
  //     coinIcon: "/assets/icons/usdt-coin.png",
  //     coinName: "USDT",
  //     coinFullName: "Tether Coin",
  //     CoinChain: "Ethereum",
  //     CoinChainDesktop: "Ethereum Chain",
  //   },
  //   {
  //     coinIcon: "/assets/icons/usdc-coin.png",
  //     coinName: "USDC",
  //     coinFullName: "USDC Coin",
  //     CoinChain: "Ethereum",
  //     CoinChainDesktop: "Ethereum Chain",
  //   },
  //   {
  //     coinIcon: "/assets/icons/near.png",
  //     coinName: "Near",
  //     coinFullName: "Near",
  //     CoinChain: "Near",
  //     CoinChainDesktop: "Near",
  //   },
  //   {
  //     coinIcon: "/assets/icons/erc.svg",
  //     coinName: "ERC20 Tokens",
  //     coinFullName: "300+ ERC20 Tokens",
  //     CoinChain: "Ethereum",
  //     CoinChainDesktop: "Ethereum Chain",
  //   },
  // ];
  const [searchToken, setSearchToken] = useState(coinDetail);
  const searchCoin = (value) => {
    console.log(value);
    const data = coinDetail.filter(
      (coin) =>
        coin.symbol.toLowerCase().includes(value.toLowerCase()) ||
        coin.name.toLowerCase().includes(value.toLowerCase())
    );
    setSearchToken(data);
  };

  return (
    <>
      <section className="coin-support-hero__wrapper">
        <div className="coin-support-hero__container">
          <div className="coin-support-hero__body">
            <div className="coin-support-hero__typography">
              <div className="coin-support-hero__sub_heading">
                Coin Supported
              </div>
            </div>
            <div className="coin-support-hero__icon">
              <img src="/assets/images/support-coin/hero-icon.png" alt="" />
            </div>
            <div className="coin-support-hero__input_container">
              <input
                className="coin-support-hero__input_box"
                placeholder="Search your favourite tokens"
                //@ts-ignore
                onChange={(e) => searchCoin(e.target.value)}
              />
              <button className="coin-support-hero__input_btn">
                <img src="/assets/icons/arrow-right-2.svg" />
              </button>
            </div>
          </div>
        </div>
      </section>
      <AssetDetails searchToken={searchToken} />
    </>
  );
};
