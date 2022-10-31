import { AssetCard } from "./AssetCard";
//@ts-ignore
export const AssetDetails = ({ searchToken }) => {
  return (
    <>
      <section class="asset-details_container">
        <div class="asset-details_body">
          {
            //@ts-ignore
            searchToken.map((coinDetail) => (
              <AssetCard coinDetail={coinDetail} />
            ))
          }
          <div class="asset-details_load-more-btn-container">
            <button class="asset-details_load-more-btn">
              <span class="asset-details__loadmore__btn">
                <img
                  src="/assets/images/support-coin/load-more-vector.png"
                  alt=""
                />
              </span>
              <span class="asset-details__loadmore__desktop__btn">
                Load More
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
