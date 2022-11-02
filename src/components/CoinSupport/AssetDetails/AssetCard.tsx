//@ts-ignore
export const AssetCard = ({ coinDetail }) => {
  return (
    <>
      <div className="assets">
        <div className="assets-coin__Icon-conatiner">
          <img src={coinDetail.coinIcon} alt="" />
          <div>{coinDetail.coinName}</div>
        </div>
        <div className="coin-details">
          <div className="assets-coin__name">{coinDetail.coinFullName}</div>
          <div className="assets-coin__desktop-btn">
            {coinDetail.CoinChainDesktop}
          </div>
          <div className="assets-coin__btn">{coinDetail.CoinChain}</div>
        </div>
      </div>
    </>
  );
};
