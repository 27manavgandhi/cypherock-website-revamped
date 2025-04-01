import React, { useState, useEffect } from 'react';
import './SpinWheelPopup.css';

const prizes = [
  {
    value: '$10 Off',
    code: 'SPIN10OFF',
    gradient: 'linear-gradient(135deg, #F6C453, #DFA83C)'
  },
  {
    value: '$20 Off',
    code: 'SPIN20OFF',
    gradient: 'linear-gradient(135deg, #2D2D2D, #1C1C1C)'
  },
  {
    value: '$30 Off',
    code: 'SPIN30OFF',
    gradient: 'linear-gradient(135deg, #F6C453, #DFA83C)'
  },
  {
    value: '$40 Off',
    code: 'SPIN40OFF',
    gradient: 'linear-gradient(135deg, #2D2D2D, #1C1C1C)'
  }
];

const degreesPerSegment = 360 / prizes.length;

const SpinWheelPopup = () => {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [selectedPrize, setSelectedPrize] = useState(null);
  // Initially hide popup; it will be shown after 15s if not already used.
  const [showPopup, setShowPopup] = useState(false);
  const [copied, setCopied] = useState(false);

  // Polyfill for transferToImageBitmap to avoid errors in canvas-confetti
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      typeof HTMLCanvasElement !== 'undefined'
    ) {
      if (!HTMLCanvasElement.prototype.transferToImageBitmap) {
        HTMLCanvasElement.prototype.transferToImageBitmap = function () {
          return this;
        };
      }
    }
  }, []);

  // Check localStorage on mount. If user already spun or closed the wheel, do not show popup.
  useEffect(() => {
    if (localStorage.getItem('wheelSpun')) return;
    const timer = setTimeout(() => {
      setShowPopup(true);
    }, 15000);
    return () => clearTimeout(timer);
  }, []);

  // Trigger confetti blast when a prize is selected
  useEffect(() => {
    if (selectedPrize && typeof window !== 'undefined') {
      import('canvas-confetti').then(confettiModule => {
        const confetti = confettiModule.default;
        confetti({
          particleCount: 200,
          spread: 100,
          origin: { y: 0.5 },
          useWorker: false, // disable worker to avoid canvas.transferToImageBitmap error
          zIndex: 1001
        });
      });
    }
  }, [selectedPrize]);

  const calculateRotation = targetSegmentIndex => {
    const targetAngle = (targetSegmentIndex + 0.5) * degreesPerSegment;
    const fullRotations = 5 * 360; // Full spins for visual effect
    const finalAngle = fullRotations - targetAngle;
    const randomness = (Math.random() - 0.5) * (degreesPerSegment * 0.8);
    return finalAngle + randomness;
  };

  const handleSpin = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setSelectedPrize(null);
    setCopied(false);

    const randomIndex = Math.floor(Math.random() * prizes.length);
    const finalRotation = calculateRotation(randomIndex);

    // Brief delay to ensure the transition is applied
    setTimeout(() => {
      setRotation(finalRotation);
    }, 50);

    // End spin after the animation completes (3s + slight delay)
    setTimeout(() => {
      setIsSpinning(false);
      setSelectedPrize(prizes[randomIndex]);
      // Mark that the wheel has been used, so it doesn't show again
      localStorage.setItem('wheelSpun', 'true');
    }, 3050);
  };

  const handleCopy = () => {
    if (selectedPrize?.code) {
      navigator.clipboard
        .writeText(selectedPrize.code)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(err => console.error('Failed to copy code: ', err));
    }
  };

  const handleClose = () => {
    setShowPopup(false);
    // Also mark that the user has dismissed the popup so it won't show again
    localStorage.setItem('wheelSpun', 'true');
  };

  if (!showPopup) return null;

  return (
    <div className="spin-wheel-overlay">
      <div className="spin-wheel-popup">
        <button className="spin-wheel-close" onClick={handleClose}>
          ×
        </button>
        {!selectedPrize ? (
          <>
            <h2>Spin to Win!</h2>
            <p>Spin the wheel for a special discount!</p>
            <div className="wheel-container">
              <div className="wheel-pointer">▼</div>
              <div
                className="wheel"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transition: isSpinning ? 'transform 3s ease-out' : 'none'
                }}
              >
                {prizes.map((prize, index) => (
                  <div
                    key={index}
                    className="wheel-segment"
                    style={{
                      transform: `rotate(${
                        index * degreesPerSegment
                      }deg) skewY(-${90 - degreesPerSegment}deg)`,
                      background: prize.gradient,
                      borderRight: '1px solid rgba(0, 0, 0, 0.1)'
                    }}
                  >
                    <span
                      className="segment-text"
                      style={{
                        transform: `skewY(${
                          90 - degreesPerSegment
                        }deg) rotate(${degreesPerSegment / 2}deg)`
                      }}
                    >
                      {prize.value}
                    </span>
                  </div>
                ))}
              </div>
              {/* Central hub to cover the wheel’s intersection */}
              <div className="wheel-center"></div>
            </div>
            <button
              className="spin-button"
              onClick={handleSpin}
              disabled={isSpinning}
            >
              {isSpinning ? 'Spinning...' : 'SPIN'}
            </button>
          </>
        ) : (
          <div className="prize-display">
            <h2>Congratulations!</h2>
            <p>You won {selectedPrize.value}!</p>
            <p>Use this code at checkout:</p>
            <div className="coupon-code-container">
              <span className="coupon-code">{selectedPrize.code}</span>
              <button onClick={handleCopy} className="copy-button">
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <button className="continue-button" onClick={handleClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SpinWheelPopup;
