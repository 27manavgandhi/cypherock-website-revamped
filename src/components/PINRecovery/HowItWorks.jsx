import { useEffect, useRef, useState } from 'react';

const steps = [
  {
    title: 'Choose the wallet',
    desc: 'Select the wallet for which you need to setup PIN recovery and the email for authorization. You can setup for upto 4 wallets that you secure with your Cypherock',
    imgSrc: {
      desktop: '/assets/images/pin-recovery/pin-recovery-hiw-01-desktop.png',
      tab: '/assets/images/pin-recovery/pin-recovery-hiw-01-tab.png',
      mobile: '/assets/images/pin-recovery/pin-recovery-hiw-01-mobile.png'
    }
  },
  {
    title: 'Encrypt the PIN with Cypherock',
    desc: 'Select the wallet for which you need to setup PIN recovery and the email for authorization. You can setup for upto 4 wallets that you secure with your Cypherock',
    imgSrc: {
      desktop: '/assets/images/pin-recovery/pin-recovery-hiw-02-desktop.png',
      tab: '/assets/images/pin-recovery/pin-recovery-hiw-02-tab.png',
      mobile: '/assets/images/pin-recovery/pin-recovery-hiw-02-mobile.png'
    }
  },
  {
    title: 'Decrypt it when you want to recover it',
    desc: 'Select the wallet for which you need to setup PIN recovery and the email for authorization. You can setup for upto 4 wallets that you secure with your Cypherock',
    imgSrc: {
      desktop: '/assets/images/pin-recovery/pin-recovery-hiw-03-desktop.png',
      tab: '/assets/images/pin-recovery/pin-recovery-hiw-03-tab.png',
      mobile: '/assets/images/pin-recovery/pin-recovery-hiw-03-mobile.png'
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
    <section className="pin-recovery-hiw__wrapper">
      <div className="pin-recovery-hiw__container">
        <h3 className="pin-recovery-hiw__title">How PIN Recovery works</h3>
        <div className="pin-recovery-hiw__steps-container">
          {steps.map(({ title, desc, imgSrc }, i) => (
            <div key={title} className="pin-recovery-hiw__step">
              <img
                className="pin-recovery-hiw__step-thumbnail"
                src={imgSrc.mobile}
              />
              <div className="pin-recovery-hiw__step-content-container">
                <span className="pin-recovery-hiw__step-index">{i + 1}</span>
                <div className="pin-recovery-hiw__step-text-container">
                  <p className="pin-recovery-hiw__step-title">{title}</p>
                  <p className="pin-recovery-hiw__step-desc">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pin-recovery-hiw__steps-container--sm">
          <div className="pin-recovery-hiw__steps">
            {steps.map(({ title, desc, imgSrc }, i) => (
              <button
                className="pin-recovery-hiw__step"
                onClick={() => setActiveStepIndex(i)}
              >
                <span
                  className="pin-recovery-hiw__step-index"
                  style={{
                    marginTop: i !== activeStepIndex ? '-4px' : '0'
                  }}
                >
                  {i + 1}
                </span>
                <div className="pin-recovery-hiw__step-text-container">
                  <div
                    className="pin-recovery-hiw__step-title-bar"
                    style={{
                      color: i === activeStepIndex ? '#CCC4BE' : undefined
                    }}
                  >
                    <p>{title}</p>
                    <span>{i === activeStepIndex ? '-' : '+'}</span>
                  </div>
                  <p
                    className="pin-recovery-hiw__step-desc"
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
            className="pin-recovery-hiw__step-thumbnail"
            src={steps[activeStepIndex].imgSrc.tab}
          />
        </div>
        <div className="pin-recovery-hiw__steps-container--lg">
          <div className="pin-recovery-hiw__steps">
            {steps.map(({ title, desc, imgSrc }, i) => (
              <button
                className="pin-recovery-hiw__step"
                onClick={() => setActiveStepIndex(i)}
              >
                <span
                  className="pin-recovery-hiw__step-index"
                  style={{
                    marginTop: i !== activeStepIndex ? '-4px' : '0'
                  }}
                >
                  {i + 1}
                </span>
                <div className="pin-recovery-hiw__step-text-container">
                  <div
                    className="pin-recovery-hiw__step-title-bar"
                    style={{
                      color: i === activeStepIndex ? '#CCC4BE' : undefined
                    }}
                  >
                    <p>{title}</p>
                    <span>{i === activeStepIndex ? '-' : '+'}</span>
                  </div>
                  <p
                    className="pin-recovery-hiw__step-desc"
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
            className="pin-recovery-hiw__step-thumbnail"
            src={steps[activeStepIndex].imgSrc.desktop}
          />
        </div>
        <a
          className="cy-btn cy-btn-secondary"
          href="https://www.cypherock.com/blogs/cypherock-cover"
        >
          <span>See how it works in detail</span>
        </a>
      </div>
    </section>
  );
};
