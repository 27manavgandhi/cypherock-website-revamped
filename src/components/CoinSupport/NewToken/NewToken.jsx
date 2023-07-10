import axios from "axios";
import { useState } from "react";

export const NewToken = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const [coins, setCoins] = useState([
    {
      name: "",
      link: "",
      uid: 1,
    },
  ]);

  const setCoinName = (value, i) => {
    const tempCoins = [...coins];
    tempCoins[i].name = value;
    setCoins(tempCoins);
  };

  const setCoinLink = (value, i) => {
    const tempCoins = [...coins];
    tempCoins[i].link = value;
    setCoins(tempCoins);
  };

  const modifyCoins = (i) => {
    if (i === 0) {
      setCoins((c) => [
        ...c,
        {
          name: "",
          link: "",
          uid: coins[coins.length - 1] + 1,
        },
      ]);
    } else {
      const tempCoins = [...coins];
      tempCoins.splice(i, 1);
      setCoins(tempCoins);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (isLoading) return;

    setIsLoading(true);

    axios
      .post("https://api.cypherock.com/request-coins", {
        coins: coins.map((elem) => ({ name: elem.name, link: elem.link })),
        name: fullName,
        email,
      })
      .then(() => {
        window.showSnackbar(
          "Successfully submitted request for new tokens",
          "success"
        );
        setFullName("");
        setEmail("");
        setCoins([
          {
            name: "",
            link: "",
            uid: 1,
          },
        ]);
      })
      .catch((error) => {
        console.log(error);
        window.showSnackbar(
          "Some Error Occured. Please Try Again Later :(",
          "error"
        );
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <>
      <div className="coin-support-new-token__container">
        <div className="coin-support-new-token__body">
          <div className="coin-support-new-token__heading">
            Request new tokens
          </div>

          <form
            className="coin-support-new-token__input-container"
            disabled={
              !fullName ||
              !email ||
              coins.length === 0 ||
              coins.every((elem) => !elem.name)
            }
            onSubmit={onSubmit}
          >
            <div className="coin-support-new-token__input">
              <div className="coin-support-new-token__input-heading">
                Personal Information
              </div>
              <div className="coin-support-new-token__input-body">
                <input
                  type="text"
                  className="coin-support-new-token__input basis-1/2"
                  placeholder="Full Name"
                  value={fullName}
                  onInput={(e) => setFullName(e.target.value)}
                  required
                />
                <input
                  type="email"
                  className="coin-support-new-token__input basis-1/2"
                  placeholder="Email"
                  value={email}
                  onInput={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="coin-support-new-token__input coin-support-new-token__section-two">
              <div className="coin-support-new-token__input-heading">
                Coin/Token Information
              </div>

              {coins.map((c, i) => {
                return (
                  <div key={c.uid}>
                    <div className="coin-support-new-token__input-body">
                      <input
                        type="text"
                        className="coin-support-new-token__input basis-1/2"
                        placeholder="Name"
                        value={coins[i].name}
                        onInput={(e) => setCoinName(e.target.value, i)}
                        required
                      />
                      <input
                        type="text"
                        className="coin-support-new-token__input basis-1/2"
                        placeholder="Coinmarketcap link"
                        value={coins[i].link}
                        onInput={(e) => setCoinLink(e.target.value, i)}
                      />
                    </div>
                    <div className="coin-support-add-token__btn-container">
                      <button
                        className="coin-support-add-token__btn"
                        onClick={() => modifyCoins(i)}
                        type="button"
                      >
                        {i === 0 ? <span>+</span> : <span>-</span>}
                      </button>
                      <span className="coin-support-new-token__span">
                        Add another coin/token
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="coin-support-new-token__submit-container">
              <button className="cy-btn cy-btn-secondary" type="submit">
                <div className={isLoading ? "spin" : "spin hidden"}></div>
                <span className={isLoading ? "hidden" : ""}>
                  Submit Request
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};
