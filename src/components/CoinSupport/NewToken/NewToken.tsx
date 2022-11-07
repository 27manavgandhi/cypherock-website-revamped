import { useState } from "preact/hooks";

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
        {
          coinName: "",
          coinLink: "",
          uid: coins[coins.length - 1] + 1,
        },
        ...c,
      ]);
    } else {
      const tempCoins = [...coins];
      tempCoins.splice(i, 1);
      setCoins(tempCoins);
    }
  };

  return (
    <>
      <div className="new-token__container">
        <div className="new-token__body">
          <div className="new-token__heading">Request new tokens</div>

          <div className="new-token__input-conatiner">
            <div className="new-token__input-section">
              <div className="new-token__input-section-heading">
                Personal Information
              </div>
              <div className="input-body">
                <input
                  type="text"
                  className="new-token-input basis-1/2"
                  placeholder="Full Name"
                  value={fullName}
                  onInput={(e) => setFullName(e.target.value)}
                />
                <input
                  type="text"
                  className="new-token-input basis-1/2"
                  placeholder="Email"
                  value={email}
                  onInput={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div className="new-token__input-section sectionSecond">
              <div className="new-token__input-section-heading">
                Coin/Token Information
              </div>

              {coins.map((c, i) => {
                return (
                  <>
                    <div className="input-body">
                      <input
                        type="text"
                        className="new-token-input basis-1/2"
                        placeholder="Coin Name"
                        value={coins[i].coinName}
                        onInput={(e) => setCoinName(e.target.value, i)}
                      />
                      <input
                        type="text"
                        className="new-token-input basis-1/2"
                        placeholder="Coinmarketcap link"
                        value={coins[i].coinLink}
                        onInput={(e) => setCoinLink(e.target.value, i)}
                      />
                    </div>
                    <div className="add-token-btn__container">
                      <button
                        className="add-token-btn btn-secondary"
                        onClick={() => modifyCoins(i)}
                      >
                        {i === 0 ? <span>+</span> : <span>-</span>}
                      </button>
                      <span className="add-another-token__span">
                        Add another token
                      </span>
                    </div>
                  </>
                );
              })}
            </div>

            <div className="new-token__submit-btn_container">
              <button className="btn btn-secondary">
                <span>Submit Request</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
