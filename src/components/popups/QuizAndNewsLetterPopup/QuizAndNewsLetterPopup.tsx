import "@styles/quizAndNewsletterPopup/index.scss";
import { useEffect, useState } from "preact/hooks";

export const QuizAndNewsLetterPopup = () => {
  const [timePopup, setTimePopup] = useState(false);
  useEffect(() => {
    setTimeout(() => {
      setTimePopup(true);
    }, 3000);
  }, []);
  useEffect(() => {
    //@ts-ignore
    const handleEsc = (event) => {
      if (event.keyCode === 27) {
        setTimePopup(false);
      }
    };
    window.addEventListener("keydown", handleEsc);

    return () => {
      window.removeEventListener("keydown", handleEsc);
    };
  }, []);
  return (
    <>
      {timePopup ? (
        <section class="quiz-newsletter-popup__container">
          <div class="quiz-newsletter-popup__body">
            <div class="quiz-newsletter-popup__header__vector-conatiner">
              <div class="quiz-newsletter-popup__header__vector">
                <img
                  src="/assets/images/quiz-newsletter-popup/header-icon.png"
                  alt=""
                />
              </div>
              <div class="quiz-newsletter-popup__cross-icon">
                <button
                  class="quiz-newsletter-popup__header_cross_button"
                  onClick={() => setTimePopup(false)}
                >
                  <img
                    src="/assets/images/quiz-newsletter-popup/popup-close-icon.png"
                    alt=""
                  />
                </button>
              </div>
              <div class="quiz-newsletter-popup__typography">
                <div class="quiz-newsletter-popup__heading">
                  Safe Guard Your Crypto
                </div>
                <div class="quiz-newsletter-popup__subheading">
                  Like an Expert
                </div>
              </div>
            </div>
            <div class="quix-newsletter-popup__content">
              <div class="quix-newsletter-popup__section_one">
                <div class="quiz-newsletter-popup__list">
                  <li class="quiz-newsletter-popup__list__item">
                    <span>
                      <img
                        src="/assets/images/quiz-newsletter-popup/check-vector.png"
                        alt=""
                      />
                    </span>
                    Free beneficiary service for 1 year
                  </li>
                  <li class="quiz-newsletter-popup__list__item">
                    <span>
                      <img
                        src="/assets/images/quiz-newsletter-popup/check-vector.png"
                        alt=""
                      />
                    </span>
                    Be the first to know about
                  </li>
                  <li class="quiz-newsletter-popup__list__item">
                    <span>
                      <img
                        src="/assets/images/quiz-newsletter-popup/check-vector.png"
                        alt=""
                      />
                    </span>
                    <span>Early access to offers &</span>
                    <span class="quiz-newsletter-popup__list__graditext">
                      &nbsp;Premium Features
                    </span>
                  </li>
                  <li class="quiz-newsletter-popup__list__item">
                    <span>
                      <img
                        src="/assets/images/quiz-newsletter-popup/check-vector.png"
                        alt=""
                      />
                    </span>
                    Free updates on securing crypto
                  </li>
                  <li class="quiz-newsletter-popup__list__item">
                    <span>
                      <img
                        src="/assets/images/quiz-newsletter-popup/check-vector.png"
                        alt=""
                      />
                    </span>
                    <span class="quiz-newsletter-popup__list__graditext">
                      50%&nbsp;
                    </span>{" "}
                    off on Cypherock X1
                  </li>
                </div>
                <div class="quiz-newsletter-popup__input_container">
                  <input
                    type="text"
                    class="quiz-newsletter-popup__input"
                    placeholder="Your Email"
                  />
                  <button class="btn btn-primary quiz-newsletter-popup__input_btn">
                    <span>JOIN NOW</span>
                  </button>
                </div>
                <p class="quiz-newsletter-popup__text">
                  By completing this form you agree to receive mails from
                  Cypherock
                </p>
              </div>

              <div class="quiz-newsletter-popup__image">
                <img src="/assets/images/popup/popup-desktop.png" alt="" />
              </div>
            </div>
          </div>
        </section>
      ) : (
        ""
      )}
    </>
  );
};
