import { useState } from "react";

export const NewToken = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [coins, setCoins] = useState([
    {
      coinName: "",
      coinLink: "",
      uid: 1,
    },
  ]);

  const setCoinName = (value, i) => {
    const tempCoins = [...coins];
    tempCoins[i].coinName = value;
    setCoins(tempCoins);
  };

  const setCoinLink = (value, i) => {
    const tempCoins = [...coins];
    tempCoins[i].coinLink = value;
    setCoins(tempCoins);
  };

  const modifyCoins = (i) => {
    if (i === 0) {
      setCoins((c) => [
        ...c,
        {
          coinName: "",
          coinLink: "",
          uid: coins[coins.length - 1] + 1,
        },
      ]);
    } else {
      const tempCoins = [...coins];
      tempCoins.splice(i, 1);
      setCoins(tempCoins);
    }
  };

  const onSubmit = () => {
    const subject = "Request for new Tokens";
    let body = `Hi,\n\nI'm ${fullName} and I'd like to submit a request for new coin support on Cypherock X1 Wallet.\n`;

    for (const coin of coins) {
      if (coin.coinName) {
        body += `\nName: ${coin.coinName}`;
        if (coin.coinLink) {
          body += ` (${coin.coinLink})`;
        }
        body += "\n";
      }
    }

    window.open(
      `mailto:support@cypherock.com?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`
    );
  };

  return (
    <>
      <div className="coin-support-new-token__container">
        <div className="coin-support-new-token__body">
          <div className="coin-support-new-token__heading">
            Request coin-support-new tokens
          </div>

          <div className="coin-support-new-token__input-container">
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
                />
                <input
                  type="text"
                  className="coin-support-new-token__input basis-1/2"
                  placeholder="Email"
                  value={email}
                  onInput={(e) => setEmail(e.target.value)}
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
                        placeholder="Coin Name"
                        value={coins[i].coinName}
                        onInput={(e) => setCoinName(e.target.value, i)}
                      />
                      <input
                        type="text"
                        className="coin-support-new-token__input basis-1/2"
                        placeholder="Coinmarketcap link"
                        value={coins[i].coinLink}
                        onInput={(e) => setCoinLink(e.target.value, i)}
                      />
                    </div>
                    <div className="coin-support-add-token__btn-container">
                      <button
                        className="coin-support-add-token__btn"
                        onClick={() => modifyCoins(i)}
                      >
                        {i === 0 ? <span>+</span> : <span>-</span>}
                      </button>
                      <span className="coin-support-new-token__span">
                        Add another token
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="coin-support-new-token__submit-container">
              <button
                className="cy-btn cy-btn-secondary"
                onClick={onSubmit}
                disabled={
                  !fullName ||
                  coins.length === 0 ||
                  coins.every((elem) => !elem.coinName)
                }
              >
                <span>Submit Request</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
