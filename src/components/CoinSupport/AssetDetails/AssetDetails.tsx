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
          <div class="asset-details__loadmore_btn_container">
            <button class="asset-details__loadmore_btn">
              <span class="asset-details__loadmore_btn">
                <img
                  src="/assets/images/support-coin/load-more-vector.png"
                  alt=""
                />
              </span>
              <span class="asset-details__loadmore_desktop_btn">Load More</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
