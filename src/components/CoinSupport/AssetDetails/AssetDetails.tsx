import { AssetCard } from "./AssetCard";
//@ts-ignore
export const AssetDetails = ({ searchToken }) => {
  return (
    <>
      <section className="asset-details__wrapper">
        <div className="asset-details__container">
          <div className="asset-details__body">
            {
              //@ts-ignore
              searchToken.map((coinDetail) => (
                <AssetCard coinDetail={coinDetail} key={coinDetail.coinName} />
              ))
            }
            {/* <div className="asset-details__loadmore-btn-container"> */}
            {/*   <button className="asset-details__loadmore-btn"> */}
            {/*     <span className="asset-details__loadmore-btn"> */}
            {/*       <img */}
            {/*         src="/assets/images/support-coin/load-more-vector.png" */}
            {/*         alt="" */}
            {/*       /> */}
            {/*     </span> */}
            {/*   </button> */}
            {/*   <button className="asset-details__loadmore-desktop-btn"> */}
            {/*     <span className="asset-details__loadmore_desktop-span"> */}
            {/*       Load More */}
            {/*     </span> */}
            {/*   </button> */}
            {/* </div> */}
          </div>
        </div>
      </section>
    </>
  );
};
