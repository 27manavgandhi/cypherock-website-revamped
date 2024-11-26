import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    title: 'Choose the wallet',
    desc: 'Select the wallet for which you need to setup estate recovery and the email for authorization. You can setup for upto 4 wallets that you secure with your Cypherock',
    imgSrc: {
      desktop:
        '/assets/images/estate-recovery/estate-recovery-hiw-01-desktop.png',
      tab: '/assets/images/estate-recovery/estate-recovery-hiw-01-tab.png',
      mobile: '/assets/images/estate-recovery/estate-recovery-hiw-01-mobile.png'
    }
  },
  {
    title: 'Choose your Nominee & give them an X1 card',
    desc: 'Choose a special someone and add them as a nominee within the CySync app.',
    imgSrc: {
      desktop:
        '/assets/images/estate-recovery/estate-recovery-hiw-02-desktop.png',
      tab: '/assets/images/estate-recovery/estate-recovery-hiw-02-tab.png',
      mobile: '/assets/images/estate-recovery/estate-recovery-hiw-02-mobile.png'
    }
  },
  {
    title: 'Set your reminder time & write the final message',
    desc: `Setup a reminder time for Cypherock to ping you to check your well-being and write the final message with the other X1 card's location you intend to give to your Nominee in case you become inactive.The final message & the wallet PIN is encrypted by your X1 card and stored in the Cypherock server.`,
    imgSrc: {
      desktop:
        '/assets/images/estate-recovery/estate-recovery-hiw-03-desktop.png',
      tab: '/assets/images/estate-recovery/estate-recovery-hiw-03-tab.png',
      mobile: '/assets/images/estate-recovery/estate-recovery-hiw-03-mobile.png'
    }
  },
  {
    title: 'Retain complete control until you become inactive',
    desc: 'Cypherock follows up for the whole month to check whether you are active after the reminder time expires.',
    imgSrc: {
      desktop:
        '/assets/images/estate-recovery/estate-recovery-hiw-04-desktop.png',
      tab: '/assets/images/estate-recovery/estate-recovery-hiw-04-tab.png',
      mobile: '/assets/images/estate-recovery/estate-recovery-hiw-04-mobile.png'
    }
  },
  {
    title: 'Transfer complete',
    desc: 'After the inactivity period, Cypherock server transfers the encrypted final message to the nominee who recovers it with the X1 card. With the location of the other card & the PIN, the nominee recovers the seed phrase of your Crypto assets.',
    imgSrc: {
      desktop:
        '/assets/images/estate-recovery/estate-recovery-hiw-05-desktop.png',
      tab: '/assets/images/estate-recovery/estate-recovery-hiw-05-tab.png',
      mobile: '/assets/images/estate-recovery/estate-recovery-hiw-05-mobile.png'
    }
  }
];

export const HowItWorks = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const timeoutIDRef = useRef(null);

  useEffect(() => {
    if (timeoutIDRef.current) clearTimeout(timeoutIDRef.current);
    timeoutIDRef.current = setTimeout(() => {
      // setActiveStepIndex(prev => (prev === steps.length - 1 ? 0 : prev + 1));
    }, 2000);

    return () =>
      timeoutIDRef.current ? clearTimeout(timeoutIDRef.current) : undefined;
  }, [activeStepIndex]);

  return (
    <section className="estate-recovery-hiw__wrapper">
      <div className="estate-recovery-hiw__container">
        <h3 className="estate-recovery-hiw__title">
          How Estate Recovery works
        </h3>
        <div className="estate-recovery-hiw__steps-container">
          {steps.map(({ title, desc, imgSrc }, i) => (
            <div key={title} className="estate-recovery-hiw__step">
              <img
                className="estate-recovery-hiw__step-thumbnail"
                src={imgSrc.mobile}
              />
              <div className="estate-recovery-hiw__step-content-container">
                <span className="estate-recovery-hiw__step-index">{i + 1}</span>
                <div className="estate-recovery-hiw__step-text-container">
                  <p className="estate-recovery-hiw__step-title">{title}</p>
                  <p className="estate-recovery-hiw__step-desc">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="estate-recovery-hiw__steps-container--sm">
          <div className="estate-recovery-hiw__steps">
            {steps.map(({ title, desc, imgSrc }, i) => (
              <button
                className="estate-recovery-hiw__step"
                onClick={() => setActiveStepIndex(i)}
              >
                <span
                  className="estate-recovery-hiw__step-index"
                  style={{
                    marginTop: i !== activeStepIndex ? '-4px' : '0'
                  }}
                >
                  {i + 1}
                </span>
                <div className="estate-recovery-hiw__step-text-container">
                  <div
                    className="estate-recovery-hiw__step-title-bar"
                    style={{
                      color: i === activeStepIndex ? '#CCC4BE' : undefined
                    }}
                  >
                    <p>{title}</p>
                    <span>{i === activeStepIndex ? '-' : '+'}</span>
                  </div>
                  <p
                    className="estate-recovery-hiw__step-desc"
                    style={{
                      height: i === activeStepIndex ? '100%' : '0',
                      marginTop: i === activeStepIndex ? '16px' : '0'
                    }}
                  >
                    {desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
          <img
            className="estate-recovery-hiw__step-thumbnail"
            src={steps[activeStepIndex].imgSrc.tab}
          />
        </div>
        <div className="estate-recovery-hiw__steps-container--lg">
          <div className="estate-recovery-hiw__steps">
            {steps.map(({ title, desc, imgSrc }, i) => (
              <button
                className="estate-recovery-hiw__step"
                onClick={() => setActiveStepIndex(i)}
              >
                <span
                  className="estate-recovery-hiw__step-index"
                  style={{
                    marginTop: i !== activeStepIndex ? '-4px' : '0'
                  }}
                >
                  {i + 1}
                </span>
                <div className="estate-recovery-hiw__step-text-container">
                  <div
                    className="estate-recovery-hiw__step-title-bar"
                    style={{
                      color: i === activeStepIndex ? '#CCC4BE' : undefined
                    }}
                  >
                    <p>{title}</p>
                    <span>{i === activeStepIndex ? '-' : '+'}</span>
                  </div>
                  <p
                    className="estate-recovery-hiw__step-desc"
                    style={{
                      height: i === activeStepIndex ? '100%' : '0',
                      marginTop: i === activeStepIndex ? '16px' : '0'
                    }}
                  >
                    {desc}
                  </p>
                </div>
              </button>
            ))}
          </div>
          <img
            className="estate-recovery-hiw__step-thumbnail"
            src={steps[activeStepIndex].imgSrc.desktop}
          />
        </div>
        <a className="cy-btn cy-btn-secondary" href="/get-started">
          <span>See how it works in detail</span>
        </a>
      </div>
    </section>
  );
};
