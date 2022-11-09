//@ts-ignore
export const AssetCard = ({ coinDetail, index }) => {
  console.log(index);
  return (
    <>
      <div style={{ backgroundColor: index % 2 == 0 ? `#FAFAFA` : `#fff` }}>
        <div className="assets">
          <div className="assets-coin__icon-conatiner">
            <img
              src={`https://static.cypherock.com/images/erc20/${coinDetail.symbol}.png`}
              alt=""
            />
            <div>{coinDetail.symbol}</div>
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
