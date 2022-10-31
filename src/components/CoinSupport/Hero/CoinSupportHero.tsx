import { useState } from "preact/hooks";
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
      <section class="coin-support-hero_container">
        <div class="coin-support-hero_body">
          <div class="coin-support-hero_typography">
            <div class="coin-support-hero_heading">What tokens does</div>
            <div class="coin-support-hero_sub-heading">
              Cypherock X1 support?
            </div>
          </div>
          <div class="coin-support-hero_icon">
            <img src="/assets/images/support-coin/hero-icon.png" alt="" />
          </div>
          <div class="coin-support-hero-input_container">
            <input
              class="coin-support-hero-input_box"
              placeholder="Search your favourite tokens"
              //@ts-ignore
              onChange={(e) => searchCoin(e.target.value)}
            />
            <button class="coin-support-hero-input_btn">
              <img src="/assets/icons/arrow-right-2.svg" />
            </button>
          </div>
        </div>
      </section>
      <AssetDetails searchToken={searchToken} />
    </>
  );
};
