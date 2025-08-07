import { useEffect, useRef, useState } from 'react';
import { CircularProgressbarWithChildren } from 'react-circular-progressbar';
import { svgGradients } from '../../utils/constants';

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
  const progressIDRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const sectionDuration = 1000 * 15;

  useEffect(() => {
    if (progressIDRef.current) {
      clearInterval(progressIDRef.current);
      setProgress(0);
    }
    progressIDRef.current = setInterval(() => {
      setProgress(prev => (prev >= 100 ? 0 : prev + 1));
    }, sectionDuration / 100);

    return () => {
      progressIDRef.current && clearInterval(progressIDRef.current);
    };
  }, [activeStepIndex]);

  useEffect(() => {
    if (timeoutIDRef.current) clearTimeout(timeoutIDRef.current);
    timeoutIDRef.current = setTimeout(() => {
      setActiveStepIndex(prev => (prev === steps.length - 1 ? 0 : prev + 1));
    }, sectionDuration);

    return () => {
      timeoutIDRef.current && clearTimeout(timeoutIDRef.current);
    };
  }, [activeStepIndex]);

  return (
    <section className="pin-recovery-hiw__wrapper">
      <div className="pin-recovery-hiw__container">
        <h3 className="pin-recovery-hiw__title">How PIN Recovery works</h3>
        <div className="pin-recovery-hiw__steps-container">
          <div className="pin-recovery-hiw__step">
            <img
              className="pin-recovery-hiw__step-thumbnail"
              src={steps[activeStepIndex].imgSrc.mobile}
            />
            <div className="pin-recovery-hiw__step-content-container">
              <div
                className="pin-recovery-hiw__step-index"
                style={{ display: 'inline-block', width: 40, height: 40 }}
              >
                <CircularProgressbarWithChildren
                  value={progress}
                  styles={{
                    path: {
                      stroke: `url(#${svgGradients.gold})`,
                      strokeLinecap: 'butt'
                    },
                    text: {
                      fill: '#fff',
                      fontSize: '40px'
                    }
                  }}
                >
                  <div style={{ color: '#fff', fontSize: '20px' }}>
                    {activeStepIndex + 1}
                  </div>
                </CircularProgressbarWithChildren>
              </div>
              <div className="pin-recovery-hiw__step-text-container">
                <p className="pin-recovery-hiw__step-title">
                  {steps[activeStepIndex].title}
                </p>
                <p className="pin-recovery-hiw__step-desc">
                  {steps[activeStepIndex].desc}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="pin-recovery-hiw__steps-container--sm">
          <div className="pin-recovery-hiw__steps">
            {steps.map(({ title, desc }, i) => (
              <button
                className="pin-recovery-hiw__step"
                onClick={() => setActiveStepIndex(i)}
              >
                <span
                  className="pin-recovery-hiw__step-index"
                  style={{
                    marginTop: i !== activeStepIndex ? '-4px' : '0',
                    display: 'block',
                    height: 40,
                    width: 40
                  }}
                >
                  <CircularProgressbarWithChildren
                    value={activeStepIndex === i ? progress : 0}
                    styles={{
                      path: {
                        stroke: `url(#${svgGradients.gold})`,
                        strokeLinecap: 'butt'
                      }
                    }}
                  >
                    <div style={{ color: '#fff', fontSize: '20px' }}>
                      {i + 1}
                    </div>
                  </CircularProgressbarWithChildren>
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
            {steps.map(({ title, desc }, i) => (
              <button
                className="pin-recovery-hiw__step"
                onClick={() => setActiveStepIndex(i)}
              >
                <span
                  className="pin-recovery-hiw__step-index"
                  style={{
                    marginTop: i !== activeStepIndex ? '-4px' : '0',
                    display: 'inline-block',
                    height: 40,
                    width: 40
                  }}
                >
                  <CircularProgressbarWithChildren
                    value={activeStepIndex === i ? progress : 0}
                    styles={{
                      path: {
                        stroke: `url(#${svgGradients.gold})`,
                        strokeLinecap: 'butt'
                      }
                    }}
                  >
                    <span style={{ color: '#fff', fontSize: '20px' }}>
                      {i + 1}
                    </span>
                  </CircularProgressbarWithChildren>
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
