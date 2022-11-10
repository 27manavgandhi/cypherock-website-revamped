import { useState } from "react";

//@ts-ignore
export const AssetCard = ({ coinDetail, index, chainBtnHandler }) => {
  return (
    <div key={coinDetail.id}>
      <div style={{ backgroundColor: index % 2 == 0 ? `#FAFAFA` : `#fff` }}>
        <div className="assets">
          <div className="assets-coin__icon-conatiner">
            <img
              src={
                coinDetail.coinIcon === undefined
                  ? `https://static.cypherock.com/images/erc20/${coinDetail.symbol}.png`
                  : coinDetail.coinIcon
              }
              alt={coinDetail.name}
            />
            <div>
              {coinDetail.symbol.charAt(0).toUpperCase() +
                coinDetail.symbol.slice(1)}
            </div>
          </div>
          <div className="coin-details">
            <div className="assets-coin__name">{coinDetail.name}</div>
            <button
              className="assets-coin__desktop-btn"
              value={coinDetail.chain}
              onClick={(e) => {
                e.preventDefault();
                chainBtnHandler(e.target.value);
              }}
            >
              {coinDetail.chain}
            </button>
            <div className="assets-coin__btn">{coinDetail.chain}</div>
          </div>
        </div>
      </div>
    </div>
  );
};
