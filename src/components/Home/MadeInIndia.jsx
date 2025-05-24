import { useEffect, useState } from 'react';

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

  return isInIndia ? (
    <div className="made-in-india__section-wrapper">
      <section className="made-in-india__wrapper">
        <img src="/assets/images/home/lion.jpg" alt=" made in india lion" />
        <div className="made-in-india__text-container">
          <h2 className="made-in-india__title">Manufactured in India</h2>
          <p className="made-in-india__subtitle">
            Cypherock X1 is proudly Made in India that ensures local customer
            support for Indians and helps save money on import duty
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
  ) : null;
};

export default MadeInIndia;
