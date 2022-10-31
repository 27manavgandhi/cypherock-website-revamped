import { AssetCard } from "./AssetCard";
//@ts-ignore
export const AssetDetails = ({ searchToken }) => {
  return (
    <>
      <section class="asset-details__container">
        <div class="asset-details__body">
          {
            //@ts-ignore
            searchToken.map((coinDetail) => (
              <AssetCard coinDetail={coinDetail} />
            ))
          }
          <div class="asset-details__loadmore-btn-container">
            <button class="asset-details__loadmore-btn">
              <span class="asset-details__loadmore-btn">
                <img
                  src="/assets/images/support-coin/load-more-vector.png"
                  alt=""
                />
              </span>
            </button>
            <button className="asset-details__loadmore-desktop-btn">
              <span class="asset-details__loadmore_desktop-span">
                Load More
              </span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
