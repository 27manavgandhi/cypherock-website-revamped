export const Pagination = ({
  cardsPerPage,
  totalCards,
  paginate,
  handlePrevbtn,
  handleNextbtn,
  maxPageNumberLimit,
  minPageNumberLimit,
  currentPage,
}) => {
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
    <>
      <div className="pagination__wrapper">
        <div className="pagination__body">
          <div className="pagination-icon">
            <button
              onClick={handlePrevbtn}
              disabled={currentPage == pageNumbers[0] ? true : false}
            >
              <img src="/assets/images/support-coin/leftarrow.png" />
            </button>
          </div>
          {pageDecrementBtn}
          {pageNumbers.map((pageNumber) => {
            if (
              pageNumber < maxPageNumberLimit + 1 &&
              pageNumber > minPageNumberLimit
            ) {
              return (
                <div
                  className={
                    currentPage === pageNumber
                      ? "pagination-number-active"
                      : "pagination-number"
                  }
                >
                  <button onClick={() => paginate(pageNumber)}>
                    <span>{pageNumber}</span>
                  </button>
                </div>
              );
            } else {
              return null;
            }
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
              <img src="/assets/images/support-coin/Rightarrow.png" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};
