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

          {pageNumbers.map((pageNumber) => {
            if (
              pageNumber < maxPageNumberLimit + 1 &&
              pageNumber > minPageNumberLimit
            ) {
              return (
                <div className="pagination-number">
                  <button onClick={() => paginate(pageNumber)}>
                    <span>{pageNumber}</span>
                  </button>
                </div>
              );
            } else {
              return null;
            }
          })}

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
