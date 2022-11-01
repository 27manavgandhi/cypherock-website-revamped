//@ts-ignore
export const AssetCard = ({ coinDetail }) => {
  return (
    <>
      <div class="assets">
        <div class="assets-coin__Icon-conatiner">
          <img src={coinDetail.coinIcon} alt="" />
          <div>{coinDetail.coinName}</div>
        </div>
        <div class="coin-details">
          <div class="assets-coin__name">{coinDetail.coinFullName}</div>
          <div class="assets-coin__desktop-btn">
            {coinDetail.CoinChainDesktop}
          </div>
          <div class="assets-coin__btn">{coinDetail.CoinChain}</div>
        </div>
      </div>
    </>
  );
};
