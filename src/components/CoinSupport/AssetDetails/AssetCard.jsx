import { useState } from "react";

//@ts-ignore
export const AssetCard = ({ coinDetail, index, chainBtnHandler }) => {
  return (
    <div key={coinDetail.id}>
      <div style={{ backgroundColor: index % 2 == 0 ? `#FAFAFA` : `#fff` }}>
        <div className="coin-support__assets">
          <div className="coin-support__assets-icon-conatiner">
            <img
              src={
                coinDetail.coinIcon === undefined
                  ? `https://static.cypherock.com/images/erc20-by-id/${coinDetail.id}.png`
                  : coinDetail.coinIcon
              }
              alt={coinDetail.name}
            />
            <div>
              {coinDetail.symbol.charAt(0).toUpperCase() +
                coinDetail.symbol.slice(1)}
            </div>
          </div>
          <div className="coin-support__coin-details">
            <div className="coin-support__assets-coin-name">
              {coinDetail.name}
            </div>
            <button
              className="coin-support__assets-coin-desktop-btn"
              value={coinDetail.chain}
              onClick={(e) => {
                e.preventDefault();
                chainBtnHandler(e.target.value);
              }}
            >
              {coinDetail.chain}
            </button>
            <div className="coin-support__assets-coin-btn">
              {coinDetail.chain}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
