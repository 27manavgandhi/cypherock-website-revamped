import { useState, useEffect, useRef } from 'react';
import { AssetCard } from './AssetCard';
import { Pagination } from './Pagination';

export const AssetDetails = ({ searchToken, chainBtnHandler }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [cardsPerPage, setCardsPerPage] = useState(12);

  const [pageNumberLimit, setpageNumberLimit] = useState(5);
  const [maxPageNumberLimit, setmaxPageNumberLimit] = useState(5);
  const [minPageNumberLimit, setminPageNumberLimit] = useState(0);

  const indexOfLastCard = currentPage * cardsPerPage;
  const indexOfFirstCard = indexOfLastCard - cardsPerPage;
  const currentCard = searchToken.slice(indexOfFirstCard, indexOfLastCard);

  const paginationRef = useRef();
  const tableRef = useRef();

  useEffect(() => {
    setCurrentPage(1);
  }, [searchToken]);

  const onPaginateClick = () => {
    function isInViewport(element) {
      const rect = element.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <=
          (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <=
          (window.innerWidth || document.documentElement.clientWidth)
      );
    }

    setTimeout(() => {
      if (tableRef.current && paginationRef.current) {
        const currentScroll = window.pageYOffset;
        const rect = tableRef.current.getBoundingClientRect();
        if (!isInViewport(paginationRef.current)) {
          window.scroll({
            top: rect.y + currentScroll
          });
        }
      }
    }, 0);
  };

  const paginate = pageNumber => {
    setCurrentPage(pageNumber);
    onPaginateClick();
  };

  const handlePrevbtn = () => {
    setCurrentPage(currentPage - 1);

    if ((currentPage - 1) % pageNumberLimit == 0) {
      setmaxPageNumberLimit(maxPageNumberLimit - pageNumberLimit);
      setminPageNumberLimit(minPageNumberLimit - pageNumberLimit);
    }

    onPaginateClick();
  };
  const handleNextbtn = () => {
    setCurrentPage(currentPage + 1);

    if (currentPage + 1 > maxPageNumberLimit) {
      setmaxPageNumberLimit(maxPageNumberLimit + pageNumberLimit);
      setminPageNumberLimit(minPageNumberLimit + pageNumberLimit);
    }

    onPaginateClick();
  };
  return (
    <>
      <section className="coin-support-asset-details__wrapper">
        <div className="coin-support-asset-details__container">
          <div ref={tableRef} className="coin-support-asset-details__body">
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
                key={`${coinDetail.id}`}
                coinDetail={{
                  ...coinDetail,
                  chain: Object.keys(coinDetail.platforms)
                }}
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
          ref={paginationRef}
        />
      </section>
    </>
  );
};
