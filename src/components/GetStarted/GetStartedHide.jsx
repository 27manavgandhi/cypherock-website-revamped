import "./gsHide.scss";

export default function GetStartedHide() {
  return (
    <div className="gs-hide__section-wrapper">
      <section className="gs-hide__wrapper">
        <div className="gs-hide__text-wrapper">
          <h1 className="gs-hide__text-title">
            Visit this page on your PC to get started with your Cypherock X1
          </h1>
          <p className="gs-hide__text-desc">http://cypherock.com/gs</p>
          <a className="cy-btn cy-btn-secondary z-10" href="/">
            <span>Return to Home Page</span>
          </a>
        </div>
        <img
          className="gs-hide__device-image"
          src="/assets/images/get-started/card-wallet.png"
          alt="Cypherock X1 wallet and X1 cards"
        />
      </section>
    </div>
  );
}
