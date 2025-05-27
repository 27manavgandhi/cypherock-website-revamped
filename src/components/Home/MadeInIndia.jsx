import React, { useEffect, useState } from 'react';

const MadeInIndia = () => {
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

  if (!isInIndia) return null;

  return (
    <>
      {/* Inline CSS for this component only */}
      <style>{`
        .made-in-india__link {
          text-decoration: underline;
          color: inherit;
          cursor: pointer;
        }
        /* Optional: you can also scope any other styles here */
      `}</style>

      <div className="made-in-india__section-wrapper">
        <section className="made-in-india__wrapper">
          <img src="/assets/images/home/lion.png" alt="made in india lion" />
          <div className="made-in-india__text-container">
            <h2 className="made-in-india__title">Manufactured in India</h2>
            <p className="made-in-india__subtitle">
              Cypherock X1 is proudly Made in India — the same country where{' '}
              <a
                href="https://www.theguardian.com/technology/2025/apr/25/apple-source-us-iphones-india-china-trump-trade-war"
                target="_blank"
                rel="noopener noreferrer"
                className="made-in-india__link"
              >
                iPhones are manufactured
              </a>{' '}
              — ensuring local customer support for Indians and helping save
              money on import duty.
            </p>
          </div>
        </section>

        <img
          src="/assets/images/home/tiranga-mobile.png"
          alt="indian flag"
          className="made-in-india__tiranga-img made-in-india__tiranga-img--mobile"
        />
        <img
          src="/assets/images/home/tiranga-tab.png"
          className="made-in-india__tiranga-img made-in-india__tiranga-img--tab"
        />
        <img
          src="/assets/images/home/tiranga-laptop.png"
          className="made-in-india__tiranga-img made-in-india__tiranga-img--laptop"
        />
      </div>
    </>
  );
};

export default MadeInIndia;
