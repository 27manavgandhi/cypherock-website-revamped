import { useState } from "react";
import { AssetCard } from "./AssetCard";
import { Pagination } from "./pagination";
export const AssetDetails = ({ searchToken, chainBtnHandler }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(12);

  const [pageNumberLimit, setpageNumberLimit] = useState(5);
  const [maxPageNumberLimit, setmaxPageNumberLimit] = useState(5);
  const [minPageNumberLimit, setminPageNumberLimit] = useState(0);

  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCard = searchToken.slice(indexOfFirstCard, indexOfLastCard);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const handlePrevbtn = () => {
    setCurrentPage(currentPage - 1);

    if ((currentPage - 1) % pageNumberLimit == 0) {
      setmaxPageNumberLimit(maxPageNumberLimit - pageNumberLimit);
      setminPageNumberLimit(minPageNumberLimit - pageNumberLimit);
    }
  };
  const handleNextbtn = () => {
    setCurrentPage(currentPage + 1);

    if (currentPage + 1 > maxPageNumberLimit) {
      setmaxPageNumberLimit(maxPageNumberLimit + pageNumberLimit);
      setminPageNumberLimit(minPageNumberLimit + pageNumberLimit);
    }
  };
  return (
    <>
      <section className="coin-support-asset-details__wrapper">
        <div className="coin-support-asset-details__container">
          <div className="coin-support-asset-details__body">
            <div className="coin-support-assets__nav">
              <div className="coin-support-assets__nav-coin-icon-conatiner">
                <div>Symbol</div>
              </div>
              <div className="coin-support-assets-nav__coin-details">
                <div className="coin-support-assets__nav-name">Token Name</div>
                <div className="coin-support-assets__nav-desktop-btn">
                  Chain
                </div>
                <div className="coin-support-assets__nav-btn">Chain</div>
              </div>
            </div>

            {currentCard.map((coinDetail, index) => (
              <AssetCard
                key={coinDetail.id}
                coinDetail={coinDetail}
                index={index}
                chainBtnHandler={chainBtnHandler}
              />
            ))}
          </div>
        </div>
        <Pagination
          currentPage={currentPage}
          cardsPerPage={cardsPerPage}
          totalCards={searchToken.length}
          paginate={paginate}
          handlePrevbtn={handlePrevbtn}
          handleNextbtn={handleNextbtn}
          maxPageNumberLimit={maxPageNumberLimit}
          minPageNumberLimit={minPageNumberLimit}
        />
      </section>
    </>
  );
};
