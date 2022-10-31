// const { coinDetail } = Astro.props;

//@ts-ignore
export const AssetCard = ({ coinDetail }) => {
  return (
    <>
      <div class="assets">
        <div class="assets-coin_Icon-conatiner">
          <img src={coinDetail.coinIcon} alt="" />
          <div class="assets_coin_name-short">{coinDetail.coinName}</div>
        </div>
        <div class="coin-details">
          <div class="assets-coin_name">{coinDetail.coinFullName}</div>
          <div class="assets-coin__chain__desktop__btn">
            {coinDetail.CoinChainDesktop}
          </div>
          <div class="assets-coin_btn">{coinDetail.CoinChain}</div>
        </div>
      </div>
    </>
  );
};
