//@ts-ignore
export const AssetCard = ({ coinDetail }) => {
  return (
    <>
      <div class="assets">
        <div class="assets-coin__Icon_conatiner">
          <img src={coinDetail.coinIcon} alt="" />
          <div class="assets_coin__name_short">{coinDetail.coinName}</div>
        </div>
        <div class="coin-details">
          <div class="assets-coin__name">{coinDetail.coinFullName}</div>
          <div class="assets-coin__chain__desktop__btn">
            {coinDetail.CoinChainDesktop}
          </div>
          <div class="assets-coin__btn">{coinDetail.CoinChain}</div>
        </div>
      </div>
    </>
  );
};
