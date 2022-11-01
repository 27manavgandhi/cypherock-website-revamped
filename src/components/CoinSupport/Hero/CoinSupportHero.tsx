import { useState } from "react";
import { AssetDetails } from "../AssetDetails/AssetDetails";

export const CoinSupportHero = () => {
  const coinDetail = [
    {
      coinIcon: "/assets/images/support-coin/asset-bnt.png",
      coinName: "BNT",
      coinFullName: "Bencor",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
    {
      coinIcon: "/assets/images/support-coin/asset-bat.png",
      coinName: "BAT",
      coinFullName: "Basic Attention Token",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
    {
      coinIcon: "/assets/images/support-coin/asset-omg.png",
      coinName: "OMG",
      coinFullName: "OmiseGo",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
    {
      coinIcon: "/assets/images/support-coin/asset-tenx.png",
      coinName: "TenX",
      coinFullName: "TenX",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
    {
      coinIcon: "/assets/images/support-coin/asset-bnt.png",
      coinName: "BNT",
      coinFullName: "Bencor",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
    {
      coinIcon: "/assets/images/support-coin/asset-bat.png",
      coinName: "BAT",
      coinFullName: "Basic Attention Token",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
    {
      coinIcon: "/assets/images/support-coin/asset-omg.png",
      coinName: "OMG",
      coinFullName: "OmiseGo",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
    {
      coinIcon: "/assets/images/support-coin/asset-tenx.png",
      coinName: "TenX",
      coinFullName: "TenX",
      CoinChain: "Ethereum",
      CoinChainDesktop: "Ethereum Chain",
      CoinMoreDetailsLink: "Ethereum Chain",
    },
  ];
  //@ts-ignore
  const [searchToken, setSearchToken] = useState(coinDetail);
  //@ts-ignore
  const searchCoin = (value) => {
    //@ts-ignore
    const data = coinDetail.filter(
      (coin) =>
        coin.coinFullName.toLowerCase().includes(value.toLowerCase()) ||
        coin.coinName.toLowerCase().includes(value.toLowerCase())
    );
    setSearchToken(data);
    console.log(data);
  };
  return (
    <>
      <section className="coin-support-hero__container">
        <div className="coin-support-hero__body">
          <div className="coin-support-hero__typography">
            <div className="coin-support-hero__heading">What tokens does</div>
            <div className="coin-support-hero__sub_heading">
              Cypherock X1 support?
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
      </section>
      <AssetDetails searchToken={searchToken} />
    </>
  );
};
