import { useState } from 'react';

//@ts-ignore
export const AssetCard = ({ coinDetail, index, chainBtnHandler }) => {
  return (
    <div key={coinDetail.id} className="coin-support__assets">
      <div className="coin-support__assets-icon-symbol-name-container-mobile">
        <div className="coin-support__assets-icon-symbol-conatiner">
          <img
            src={
              coinDetail.coinIcon === undefined
                ? `https://static.cypherock.com/images/erc20-by-id/${coinDetail.id}.png`
                : coinDetail.coinIcon
            }
            alt={coinDetail.name}
          />
          <div>
            <span>
              {(
                coinDetail.symbol.charAt(0) + coinDetail.symbol.slice(1)
              ).toUpperCase()}
            </span>
            <span>{coinDetail.name}</span>
          </div>
        </div>
      </div>
      <div className="coin-support__assets-icon-symbol-conatiner">
        <img
          src={
            coinDetail.coinIcon === undefined
              ? `https://static.cypherock.com/images/erc20-by-id/${coinDetail.id}.png`
              : coinDetail.coinIcon
          }
          alt={coinDetail.name}
        />
        <div>
          {(
            coinDetail.symbol.charAt(0) + coinDetail.symbol.slice(1)
          ).toUpperCase()}
        </div>
      </div>
      <div className="coin-support__assets-coin-name">{coinDetail.name}</div>
      <div className="coin-support__chains-container">
        {Array.isArray(coinDetail.chain) ? (
          coinDetail.chain.map((chain, index) => (
            <span key={chain}>
              <button
                className="coin-support__assets-coin-btn"
                value={chain}
                onClick={e => {
                  e.preventDefault();
                  chainBtnHandler(e.target.value);
                }}
              >
                {chain}
              </button>
              {index < coinDetail.chain.length - 1 ? ', ' : ''}
            </span>
          ))
        ) : (
          <button
            className="coin-support__assets-coin-btn"
            value={coinDetail.chain}
            onClick={e => {
              e.preventDefault();
              chainBtnHandler(e.target.value);
            }}
          >
            {coinDetail.chain}
          </button>
        )}
      </div>
    </div>
  );
};
