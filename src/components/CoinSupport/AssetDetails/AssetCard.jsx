//@ts-ignore
export const AssetCard = ({ coinDetail, index }) => {
  return (
    <>
      <div style={{ backgroundColor: index % 2 == 0 ? `#FAFAFA` : `#fff` }}>
        <div className="assets">
          <div className="assets-coin__icon-conatiner">
            <img
              src={
                coinDetail.coinIcon === undefined
                  ? `https://static.cypherock.com/images/erc20/${coinDetail.symbol}.png`
                  : coinDetail.coinIcon
              }
              alt=""
            />
            <div>
              {coinDetail.symbol.charAt(0).toUpperCase() +
                coinDetail.symbol.slice(1)}
            </div>
          </div>
          <div className="coin-details">
            <div className="assets-coin__name">{coinDetail.name}</div>
            <div className="assets-coin__desktop-btn">Ethereum</div>
            <div className="assets-coin__btn">Ethereum</div>
          </div>
        </div>
      </div>
    </>
  );
};
