import { useState } from 'react';

const steps = [
  {
    title: 'Choose the wallet',
    desc: 'Select the wallet for which you need to setup PIN recovery and the email for authorization. You can setup for upto 4 wallets that you secure with your Cypherock',
    imgSrc: ''
  },
  {
    title: 'Encrypt the PIN with Cypherock',
    desc: 'Select the wallet for which you need to setup PIN recovery and the email for authorization. You can setup for upto 4 wallets that you secure with your Cypherock',
    imgSrc: ''
  },
  {
    title: 'Decrypt it when you want to recover it',
    desc: 'Select the wallet for which you need to setup PIN recovery and the email for authorization. You can setup for upto 4 wallets that you secure with your Cypherock',
    imgSrc: ''
  }
];

export const HowItWorks = () => {
  const [activeStepIndex, setActiveStepIndex] = useState(null);

  return (
    <section className="pin-recovery-hiw__wrapper">
      <div className="pin-recovery-hiw__container">
        <h3 className="pin-recovery-hiw__title">How PIN Recovery works</h3>
        <div className="pin-recovery-hiw__steps-container--sm">
          {steps.map(({ title, desc, imgSrc }, i) => (
            <div key={title} className="pin-recovery-hiw__step">
              <img className="pin-recovery-hiw__step-thumbnail" />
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
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="21"
                    viewBox="0 0 20 21"
                    fill="none"
                    className="pin-recovery-hiw__active-step-border"
                    style={{
                      opacity: i === activeStepIndex ? 1 : 0
                    }}
                  >
                    <path
                      d="M0 0.5C2.62644 0.5 5.22716 1.01732 7.65367 2.02241C10.0802 3.0275 12.285 4.50069 14.1421 6.35787C15.9993 8.21504 17.4725 10.4198 18.4776 12.8463C19.4827 15.2728 20 17.8736 20 20.5H18C18 18.1362 17.5344 15.7956 16.6298 13.6117C15.7252 11.4278 14.3994 9.44353 12.7279 7.77208C11.0565 6.10062 9.07216 4.77475 6.8883 3.87017C4.70444 2.96558 2.36379 2.5 0 2.5V0.5Z"
                      fill="url(#paint0_linear_1379_66416)"
                    />
                    <defs>
                      <linearGradient
                        id="paint0_linear_1379_66416"
                        x1="-19.9237"
                        y1="20.5"
                        x2="20.0763"
                        y2="20.5"
                        gradientUnits="userSpaceOnUse"
                      >
                        <stop stopColor="#E9B873" />
                        <stop offset="0.369792" stopColor="#FEDD8F" />
                        <stop offset="1" stopColor="#B78D51" />
                      </linearGradient>
                    </defs>
                  </svg>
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
          <img className="pin-recovery-hiw__step-thumbnail" />
        </div>
        <a className="cy-btn cy-btn-secondary" href="/get-started">
          <span>See how it works in detail</span>
        </a>
      </div>
    </section>
  );
};
