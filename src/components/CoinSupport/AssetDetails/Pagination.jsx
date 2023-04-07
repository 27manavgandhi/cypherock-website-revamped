import React from "react";

export const Pagination = React.forwardRef(
  (
    {
      cardsPerPage,
      totalCards,
      paginate,
      handlePrevbtn,
      handleNextbtn,
      maxPageNumberLimit,
      minPageNumberLimit,
      currentPage,
    },
    ref
  ) => {
    const pageNumbers = [];

    for (let i = 1; i <= Math.ceil(totalCards / cardsPerPage); i++) {
      pageNumbers.push(i);
    }

    let pageIncrementBtn = null;
    if (pageNumbers.length > maxPageNumberLimit) {
      pageIncrementBtn = (
        <li style={{ listStyleType: "none" }} onClick={handleNextbtn}>
          <span>...</span>
        </li>
      );
    }

    let pageDecrementBtn = null;
    if (minPageNumberLimit >= 1) {
      pageDecrementBtn = (
        <li style={{ listStyleType: "none" }} onClick={handlePrevbtn}>
          <span>...</span>
        </li>
      );
    }

    return (
      <div className="pagination__wrapper" ref={ref}>
        <div className="pagination__body">
          <div className="pagination-icon">
            <button
              onClick={handlePrevbtn}
              disabled={currentPage == pageNumbers[0] ? true : false}
            >
              <img
                src="/assets/images/support-coin/leftarrow.png"
                alt="left arrow"
              />
            </button>
          </div>
          {pageDecrementBtn}
          {pageNumbers
            .filter((pageNumber) => {
              return (
                pageNumber < maxPageNumberLimit + 1 &&
                pageNumber > minPageNumberLimit
              );
            })
            .map((pageNumber) => {
              return (
                <div
                  key={pageNumber}
                  className={
                    currentPage === pageNumber
                      ? `pagination-number-active`
                      : "pagination-number"
                  }
                >
                  <button onClick={() => paginate(pageNumber)}>
                    <span>{pageNumber}</span>
                  </button>
                </div>
              );
            })}
          {pageIncrementBtn}
          <div className="pagination-icon">
            <button
              onClick={handleNextbtn}
              disabled={
                currentPage == pageNumbers[pageNumbers.length - 1]
                  ? true
                  : false
              }
            >
              <img
                src="/assets/images/support-coin/Rightarrow.png"
                alt="right arrow"
              />
            </button>
          </div>
        </div>
      </div>
    );
  }
);
