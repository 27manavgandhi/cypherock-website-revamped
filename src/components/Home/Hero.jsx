import { useEffect, useState } from 'react';

const Hero = () => {
  const [isInIndia, setIsInIndia] = useState(false);

  useEffect(() => {
    fetch('https://api.country.is/')
      .then(res => res.json())
      .then(data => {
        if (data?.country === 'IN') {
          setIsInIndia(true);
        }
      });
  }, []);

  return (
    <div className="home-hero__section-wrapper">
      <section className="home-hero__wrapper">
        <div className="home-hero__container">
          <div className="home-hero__text-wrapper">
            <div className="home-hero__text-container">
              <h1 className="home-hero__text-1">
                Say Goodbye to loss of Crypto
              </h1>
              <h2 className="home-hero__text-2">
                Cypherock X1 is the World's safest hardware wallet with
                non-custodial inheritance
              </h2>
            </div>
            <div className="home-hero__btn_container">
              <a
                className="cy-btn cy-btn-primary home-hero__btn_1"
                href={`https://www.cypherock.com/product/cypherock-x1`}
                target="_blank"
              >
                <span>Get Your Cypherock X1</span>
              </a>

              <a
                className="cy-btn cy-btn-secondary home-hero__btn_2"
                href="https://t.me/cypherock"
                target="_blank"
              >
                <span>Join Community</span>
              </a>
            </div>
          </div>
        </div>
        {isInIndia ? (
          <div className="home-hero__made-in-india-container">
            <img
              src="/assets/images/home/made-in-india-lion.png"
              alt="made in india lion"
            />
            <p>Proudly manufactured in India</p>
            <img src="/assets/images/home/india-flag.png" alt="indian flag" />
          </div>
        ) : null}
      </section>
    </div>
  );
};

export default Hero;
